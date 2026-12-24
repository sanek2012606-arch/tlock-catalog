"""Контрольный заказ в изолированном контексте Playwright.

run(page, width) получает пустую корзину и локальную маршрутизацию страниц
магазина. Все суммы в тесте заданы в копейках. Внешние ссылки не открываются.
"""
from decimal import Decimal, ROUND_HALF_UP
import re


CASES = (
    ("albero", "Классика 3", 3_226_768),
    ("utdoors", "Molding 1", 1_905_000),
    ("vfd", "Порта", 2_492_300),
    ("vhodnye-dveri", "Термо 6", 3_525_000),
    ("vh-utdoors", "Титан", 2_655_000),
    ("vandraft", "Верба", 6_250_000),
    ("cmdoors", "LORD", 6_000_000),
    ("laminat", "EPL204", 2_666_021),
    ("linoleum", "Нуменор 1", 1_761_060),
    ("furnitura", "60713", None),
)
INTERIOR = {
    # Штатный раскрой погонажа для двух проёмов, не две отдельные покупки.
    "albero": ("ax", 6_197_736),
    "utdoors": ("ut6", 3_668_000),
    "vfd": ("vf6", 4_916_100),
}


def cents(rubles):
    return int((Decimal(str(rubles)) * 100).quantize(Decimal(1), rounding=ROUND_HALF_UP))


def displayed(text):
    number = "".join(text.split()).replace(",", ".")
    assert re.fullmatch(r"\d+(?:\.\d{1,2})?₽", number), text
    return cents(number[:-1])


def run(t, w):
    loc = t.locator

    def tap(selector):
        target = loc(selector).first
        if w < 800:
            target.tap()
        else:
            target.click()

    def pick(field, choice):
        tap(f'button[data-pick="{field}"]')
        tap("#fp-picker " + choice)
        loc("#fp-picker").wait_for(state="hidden")

    def quote(expected):
        value = loc(f"dialog[open] .{prefix}-buy strong").inner_text()
        assert displayed(value) == expected, (slug, value, expected)

    def verify_cart(count, expected, pending=0):
        rows, amount, unknown = t.evaluate(
            "[MDPCart.getItems(),MDPCart.getTotal(),MDPCart.getPendingCount()]"
        )
        assert (len(rows), cents(amount), unknown) == (count, expected, pending), (
            slug, len(rows), amount, unknown
        )
        assert sum(cents(Decimal(str(x["price"])) * Decimal(str(x["quantity"])))
                   for x in rows if not x["pricePending"]) == expected
        if loc("[data-mdp-cart-modal].open").count():
            assert loc(".mdp-cart-item").count() == count
            assert displayed(loc("[data-mdp-cart-total]").inner_text()) == expected
        return rows

    total = 0
    for i, (slug, name, price) in enumerate(CASES):
        t.goto("https://magazin-dveri-i-pola.ru/" + slug, wait_until="domcontentloaded")
        prefix = INTERIOR.get(slug, ("fp", None))[0]
        tile = f".{prefix}-tile"
        loc(tile).first.wait_for()
        verify_cart(i, total)
        if slug == "cmdoors":
            tap('[data-category="smart"]')
            loc("#fp-search").fill("LORD")
            tile = '[data-key="smart-lord"] .fp-tile'
        tap(tile)
        buy = "dialog[open] [data-buy]"
        loc(buy).wait_for()

        if slug in INTERIOR:
            quote(price)
            tap("[data-add]")
            quote(INTERIOR[slug][1])
            tap("fieldset:last-child [data-delete]")
            if slug == "vfd":
                # Неизвестная стоимость не должна превращаться в оплачиваемый заказ.
                unknown = t.evaluate("""() => {
                    const p = INTERIOR_DOORS_PRODUCTS.find(x => x.fullName.startsWith('Порта '));
                    const q = VFDCalc.calculate({...p, price: null,
                        priceBySize: p.priceBySize.map(s => ({...s,price:null}))});
                    return [q.ok, q.cartItem, q.total, q.error];
                }""")
                assert unknown[:3] == [False, None, None] and unknown[3], unknown
        elif slug in ("vh-utdoors", "vandraft"):
            assert "панель" in loc(buy).inner_text().lower()
            verify_cart(i, total)
            if slug == "vh-utdoors":
                pick("panel", "[data-choose]")
            else:
                pick("panel", '[data-choose="vd-apartment-in-404eecfc93"]')
                quote(3_350_000 + 2_290_000)
                assert loc('[data-pick="hardware"] small').inner_text() == "Выберите ручку"
                for variant, fee in ((5, 200_000), (6, 200_000), (1, 0), (5, 200_000)):
                    pick("hardware", f'[data-choose="handle-{variant}"]')
                    quote(5_640_000 + fee)
                    tap('[data-pick="hardware"]')
                    chosen = loc('#fp-picker .picked [data-choose]')
                    assert chosen.count() == 1 and chosen.get_attribute("data-choose") == f"handle-{variant}"
                    assert "Выбрано" in chosen.inner_text()
                    tap('#fp-picker [data-exit]')
                tap('label:has([value="apartment-extra-1"])')
        elif slug == "cmdoors":
            assert loc('#fp-modal a[href*="cmdoors.ru"]').count() == 0
            quote(price)
            pick("lock", '[data-choose="smart-guardian"]')
            quote(3_540_000 + 420_000)
            pick("lock", '[data-choose="smart-iql"]')
        elif slug == "laminat":
            assert loc('input[name="area"]').input_value() == "20"
            assert loc("#eg-waste").input_value() == "0.05"
            quote(price)
            loc("#eg-underlay-select").select_option("solid-green-3")
            quote(price + 4 * 55_000)
            loc("#eg-underlay-select").select_option("")
        elif slug == "linoleum":
            assert [loc(f'input[name="{x}"]').input_value() for x in ("width", "length")] == ["3", "4"]
            quote(price)
            assert loc("tbody tr[data-roll]").count() == 4
            loc("#mdp-calc-width").select_option("2.5")
            quote(16 * 119_800)
            loc("#mdp-calc-width").select_option("auto")
        elif slug == "furnitura":
            tap('[data-variant="60711"]')
            assert loc("#fp-code").inner_text() == "60711"
            tap('[data-variant="60713"]')
            assert loc("#fp-code").inner_text() == name
            # Справочная цена за штуку отображается только в каталоге.
            quote(71_982)

        if loc("#fp-quantity").is_visible():
            loc("#fp-quantity").fill("0")
            assert loc(buy).is_disabled()
            loc("#fp-quantity").fill("1")
            tap('[data-step="1"]')
            assert loc("#fp-quantity").input_value() == "2"
            quote(2 * (price if price is not None else 71_982))
            tap('[data-step="-1"]')
        quote(price if price is not None else 71_982)
        tap(buy)
        loc("[data-mdp-cart-modal].open").wait_for()
        total += price or 0
        row = verify_cart(i + 1, total, int(price is None))[-1]
        assert name in row["title"] + " " + row["sku"], (slug, row["title"], row["sku"])
        assert row["pricePending"] == (price is None)
        assert row["quantity"] == {"laminat": 9, "linoleum": 14.7}.get(slug, 1)
        options = row["options"]
        if slug == "vandraft":
            assert "Прима 2" in options["Внутренняя панель"]
            assert "Пава хром" in options["Фурнитура"]
            assert "Монтаж" in options["Дополнительные опции"]
        elif slug == "cmdoors":
            assert row["sku"] == "COMMAND-smart-lord"
            assert "iQLocks P300" in options["Замковая группа"]
        elif slug == "vh-utdoors":
            assert "Панель 3" in options["Сменная панель"]
        elif slug == "laminat":
            assert row["packArea"] == 2.5427 and row["pricePerM2"] == 1165
        elif slug == "linoleum":
            assert options["Ширина рулона"] == "3,5 м" and options["Стыков"] == "0"
            assert loc(".mdp-cart-item").last.locator("[data-action=plus]").count() == 0
        elif slug == "furnitura":
            assert row["sku"] == "60713" and "Ajax" in row["title"]
            assert "по запросу" in loc(".mc-pending").inner_text().lower()
        print(w, slug, name, price, total, flush=True)
        if i + 1 < len(CASES):
            tap("[data-mdp-cart-close]")

    assert total == 30_481_149
    for index, delta in [(0, 3_226_768), (7, 296_225), (9, 0)]:
        line = f'.mdp-cart-item[data-index="{index}"]'
        tap(line + " [data-action=plus]")
        verify_cart(10, total + delta, 1)
        tap(line + " [data-action=minus]")
        verify_cart(10, total, 1)

    t.reload(wait_until="domcontentloaded")
    t.wait_for_function("!!window.MDPCart")
    verify_cart(10, total, 1)
    tap("[data-mdp-cart-open]")
    tap("[data-review]")
    draft = loc("#mdp-cart-dialog textarea").input_value()
    assert "60713" in draft and "Цена по запросу" in draft
    assert "304811,49₽" in "".join(draft.split())
    tap("[data-mdp-cart-close]")
    return total

