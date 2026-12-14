/* Загрузчик изображений каталога межкомнатных дверей.
   Скачивает единый ZIP с WebP-файлами, заменяет локальные пути в данных
   каталога и изображения, уже добавленные в DOM, на blob: URL.
*/
(function (window, document) {
  'use strict';

  if (window.__INTERIOR_DOORS_IMAGE_LOADER__) return;
  window.__INTERIOR_DOORS_IMAGE_LOADER__ = true;

  var ARCHIVE_URL = 'https://cdn.jsdelivr.net/gh/sanek2012606-arch/tlock-catalog@main/door_images_webp.zip';
  var JSZIP_URL = 'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js';
  var objectUrls = new Map();
  var filesByName = new Map();
  var observer = null;

  function filenameKey(value) {
    if (!value || typeof value !== 'string') return '';
    if (/^(blob:|data:)/i.test(value)) return '';
    try { value = decodeURIComponent(value); } catch (e) {}
    value = value.split('#')[0].split('?')[0];
    value = value.slice(value.lastIndexOf('/') + 1);
    return value.replace(/\.(png|jpe?g|webp)$/i, '').toLowerCase();
  }

  function loadJsZip() {
    if (window.JSZip) return Promise.resolve(window.JSZip);
    return new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = JSZIP_URL;
      script.async = true;
      script.onload = function () {
        if (window.JSZip) resolve(window.JSZip);
        else reject(new Error('Библиотека JSZip не загрузилась.'));
      };
      script.onerror = function () { reject(new Error('Не удалось загрузить библиотеку JSZip.')); };
      document.head.appendChild(script);
    });
  }

  function getObjectUrl(key) {
    if (!key) return Promise.resolve(null);
    if (objectUrls.has(key)) return Promise.resolve(objectUrls.get(key));
    var entry = filesByName.get(key);
    if (!entry) return Promise.resolve(null);
    return entry.async('blob').then(function (blob) {
      var typedBlob = new Blob([blob], { type: 'image/webp' });
      var url = URL.createObjectURL(typedBlob);
      objectUrls.set(key, url);
      return url;
    });
  }

  function replaceImageValue(value) {
    return getObjectUrl(filenameKey(value)).then(function (url) { return url || value; });
  }

  function patchProducts() {
    var products = window.INTERIOR_DOORS_PRODUCTS;
    if (!Array.isArray(products)) return Promise.resolve(0);
    return Promise.all(products.map(function (product) {
      if (!product || typeof product !== 'object') return Promise.resolve(0);
      var tasks = [];
      if (typeof product.image === 'string') {
        tasks.push(replaceImageValue(product.image).then(function (url) {
          product.image = url;
          return !!url && url !== '';
        }));
      }
      if (Array.isArray(product.images)) {
        tasks.push(Promise.all(product.images.map(replaceImageValue)).then(function (urls) {
          product.images = urls;
          return urls.filter(Boolean).length;
        }));
      }
      return Promise.all(tasks).then(function (values) {
        return values.reduce(function (sum, value) {
          return sum + (typeof value === 'number' ? value : (value ? 1 : 0));
        }, 0);
      });
    })).then(function (counts) {
      return counts.reduce(function (sum, count) { return sum + count; }, 0);
    });
  }

  function patchImg(img) {
    if (!img || img.tagName !== 'IMG') return;
    ['src', 'data-src', 'data-original', 'data-lazy-src'].forEach(function (attr) {
      var current = img.getAttribute(attr);
      if (!current || /^(blob:|data:)/i.test(current)) return;
      var key = filenameKey(current);
      if (!key || !filesByName.has(key)) return;
      getObjectUrl(key).then(function (url) {
        if (url && img.getAttribute(attr) === current) img.setAttribute(attr, url);
      }).catch(function () {});
    });
  }

  function scanImages(root) {
    if (!root) return;
    if (root.tagName === 'IMG') patchImg(root);
    if (root.querySelectorAll) root.querySelectorAll('img').forEach(patchImg);
  }

  function watchImages() {
    scanImages(document);
    if (observer || !document.documentElement || !window.MutationObserver) return;
    observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        if (mutation.type === 'attributes') patchImg(mutation.target);
        else mutation.addedNodes.forEach(function (node) { scanImages(node); });
      });
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['src', 'data-src', 'data-original', 'data-lazy-src']
    });
  }

  function start() {
    return loadJsZip().then(function () {
      return fetch(ARCHIVE_URL, { cache: 'force-cache' });
    }).then(function (response) {
      if (!response.ok) throw new Error('Архив изображений не загрузился: HTTP ' + response.status);
      return response.arrayBuffer();
    }).then(function (buffer) {
      return window.JSZip.loadAsync(buffer);
    }).then(function (zip) {
      Object.keys(zip.files).forEach(function (path) {
        var entry = zip.files[path];
        if (entry && !entry.dir && /\.webp$/i.test(path)) {
          filesByName.set(filenameKey(path), entry);
        }
      });
      watchImages();
      return patchProducts().then(function (patched) {
        scanImages(document);
        var detail = {
          imagesInArchive: filesByName.size,
          productImageFieldsPatched: patched
        };
        window.INTERIOR_DOORS_IMAGES_STATE = { status: 'loaded', detail: detail };
        window.dispatchEvent(new CustomEvent('interiorDoorsImagesLoaded', { detail: detail }));
        return detail;
      });
    }).catch(function (error) {
      window.INTERIOR_DOORS_IMAGES_STATE = { status: 'error', message: error.message };
      console.error('[Каталог дверей] Ошибка загрузки изображений:', error);
      window.dispatchEvent(new CustomEvent('interiorDoorsImagesError', {
        detail: { message: error.message }
      }));
      throw error;
    });
  }

  window.INTERIOR_DOORS_IMAGES_READY = start();
})(window, document);
