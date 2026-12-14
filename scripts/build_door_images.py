#!/usr/bin/env python3
# Собирает локальные WebP-фотографии для каталога дверей и обновляет пути в JS.
# Этот скрипт запускается GitHub Actions для подготовки всех изображений и CDN-ссылок.
# Повторный запуск корректно обрабатывает как относительные, так и полные CDN-пути.
import concurrent.futures
import json
import re
import sys
import time
from pathlib import Path
from urllib.parse import unquote, urljoin, urlparse

import requests
from bs4 import BeautifulSoup
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
JS_FILE = ROOT / "interior_doors_products.js"
IMAGE_DIR = ROOT / "images"
BASE_URL = "https://vfd.ru"
CATALOG_URL = BASE_URL + "/catalog/interior-doors"
ASSET_BASE = "https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@main"
HEADERS = {
    "User-Agent": "Mozilla/5.0 (compatible; CatalogAssetBuilder/1.0)",
    "Accept": "text/html,image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
    "Referer": BASE_URL + "/",
}
SESSION = requests.Session()
SESSION.headers.update(HEADERS)

def extract_products(text):
    marker = "w.INTERIOR_DOORS_PRODUCTS = "
    start = text.find(marker)
    if start < 0:
        raise RuntimeError("В JS не найдена переменная INTERIOR_DOORS_PRODUCTS.")
    start += len(marker)
    end = text.find(";\n", start)
    if end < 0:
        end = text.find(";\r\n", start)
    if end < 0:
        raise RuntimeError("Не удалось определить конец массива товаров.")
    return json.loads(text[start:end])

def fetch_listing_images():
    found = {}
    for page in range(1, 12):
        url = CATALOG_URL if page == 1 else f"{CATALOG_URL}?page={page}"
        response = SESSION.get(url, timeout=45)
        response.raise_for_status()
        soup = BeautifulSoup(response.text, "html.parser")
        cards = soup.select("a.product-item")
        if not cards:
            break
        for card in cards:
            href = card.get("href", "").strip()
            img = card.select_one("img")
            if not href or not img:
                continue
            product_id = unquote(urlparse(urljoin(BASE_URL, href)).path.rstrip("/").split("/")[-1])
            source = img.get("data-src") or img.get("src")
            if not source:
                continue
            source = urljoin(BASE_URL, source)
            # На странице товара используется изображение большего размера с тем же именем.
            medium = source.replace("/small/", "/medium/")
            found[product_id] = {"small": source, "medium": medium}
        print(f"Страница каталога {page}: найдено карточек {len(cards)}")
        time.sleep(0.25)
    return found

def safe_name(value):
    name = re.sub(r"[^a-zA-Z0-9_-]+", "-", value).strip("-")
    return (name[:70] or "door") + "-listing.webp"

def target_for(product):
    existing = product.get("image") or ""
    if existing:
        parsed = urlparse(existing)
        if parsed.scheme and parsed.netloc:
            existing = unquote(parsed.path).lstrip("/")
        path = Path(existing)
        # Keep all assets inside the repository's images directory.
        if path.parts and path.parts[0] == "images":
            return path.with_suffix(".webp").as_posix()
    return "images/" + safe_name(product.get("id") or product.get("name") or "door")

def download_and_convert(item):
    product_id, sources, target = item
    if not sources:
        return product_id, target, False, "нет изображения в карточке"
    last_error = "не удалось скачать изображение"
    IMAGE_DIR.mkdir(parents=True, exist_ok=True)
    for url in (sources["medium"], sources["small"]):
        try:
            response = SESSION.get(url, timeout=60)
            response.raise_for_status()
            if len(response.content) < 500:
                raise RuntimeError("слишком маленький файл")
            from io import BytesIO
            with Image.open(BytesIO(response.content)) as im:
                im.load()
                if im.mode not in ("RGB", "RGBA"):
                    im = im.convert("RGBA" if "A" in im.getbands() else "RGB")
                out = ROOT / target
                out.parent.mkdir(parents=True, exist_ok=True)
                im.save(out, "WEBP", quality=88, method=6)
            return product_id, target, True, ""
        except Exception as exc:
            last_error = str(exc)
    return product_id, target, False, last_error

def main():
    if not JS_FILE.exists():
        raise RuntimeError("Не найден interior_doors_products.js.")
    raw = JS_FILE.read_text(encoding="utf-8")
    products = extract_products(raw)
    listing = fetch_listing_images()
    if len(listing) < 300:
        raise RuntimeError(f"В каталоге найдено только {len(listing)} изображений; остановка без публикации неполного набора.")

    jobs = []
    for product in products:
        product_id = product.get("id", "")
        sources = listing.get(product_id)
        target = target_for(product)
        jobs.append((product_id, sources, target))

    results = {}
    failures = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        futures = [pool.submit(download_and_convert, job) for job in jobs]
        for number, future in enumerate(concurrent.futures.as_completed(futures), 1):
            product_id, target, ok, error = future.result()
            results[product_id] = (target, ok)
            if not ok:
                failures.append({"id": product_id, "error": error})
            if number % 25 == 0 or number == len(futures):
                print(f"Фотографии обработаны: {number}/{len(futures)}")

    # Не перезаписываем каталог ссылками на отсутствующие файлы.
    updated = 0
    for product in products:
        target, ok = results.get(product.get("id"), ("", False))
        if not ok:
            continue
        url = ASSET_BASE + "/" + target
        product["image"] = url
        product["images"] = [url]
        updated += 1

    # Если загрузка любой фотографии завершилась ошибкой, прерываем сборку,
    # не публикуя JS с неполным набором ссылок. Успешные файлы останутся в рабочем каталоге.
    if failures:
        report = ROOT / "IMAGE_BUILD_REPORT.json"
        report.write_text(json.dumps({"total": len(products), "updated": updated, "failures": failures}, ensure_ascii=False, indent=2), encoding="utf-8")
        raise RuntimeError(f"Не удалось получить {len(failures)} фотографий. Список ошибок записан в IMAGE_BUILD_REPORT.json.")

    meta_match = re.search(r"w\.INTERIOR_DOORS_META = (\{.*?\});", raw, re.S)
    meta = json.loads(meta_match.group(1)) if meta_match else {}
    meta["imagesDownloaded"] = updated
    meta["imagesFormat"] = "webp"
    meta["imagesBase"] = ASSET_BASE + "/images/"
    js = (
        "/* Каталог межкомнатных дверей. */\n"
        "(function (w) {\n"
        "  'use strict';\n"
        f"  w.INTERIOR_DOORS_META = {json.dumps(meta, ensure_ascii=False, separators=(',', ':'))};\n"
        f"  w.INTERIOR_DOORS_PRODUCTS = {json.dumps(products, ensure_ascii=False, separators=(',', ':'))};\n"
        "})(window);\n"
    )
    JS_FILE.write_text(js, encoding="utf-8")
    report = ROOT / "IMAGE_BUILD_REPORT.txt"
    report.write_text(
        "Фотографии каталога подготовлены.\n"
        f"Карточек: {len(products)}\n"
        f"Фотографий загружено: {updated}\n"
        f"Ошибок: {len(failures)}\n"
        "Формат: WebP\n",
        encoding="utf-8",
    )
    print(f"ГОТОВО: {updated} фотографий, JS обновлён.")

if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"ОШИБКА: {exc}", file=sys.stderr)
        raise
