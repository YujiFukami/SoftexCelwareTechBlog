// content.js：対象サイトの添付欄だけで、ファイルのドロップを受け付ける
(() => {
  if (window.__scopedFileDropLoaded) return; // 何度注入されても1回だけ登録する
  window.__scopedFileDropLoaded = true;

  const ZONE_SELECTOR = '#attach-area'; // 対象サイトの添付欄に合わせて書き換える
  let overlayHost = null;
  let hideTimer = 0;

  const hasFiles = (event) =>
    !!event.dataTransfer && [...event.dataTransfer.types].includes('Files');

  function findAttachZone() {
    return document.querySelector(ZONE_SELECTOR);
  }

  // 添付欄の上に重ねる表示。Shadow DOM に入れてサイトの CSS と混ざらないようにする
  function showDropOverlay(zone) {
    clearTimeout(hideTimer);
    if (!overlayHost) {
      overlayHost = document.createElement('div');
      overlayHost.attachShadow({ mode: 'open' }).innerHTML =
        '<style>.box{position:fixed;box-sizing:border-box;z-index:2147483647;' +
        'pointer-events:none;display:flex;align-items:center;justify-content:center;' +
        'border:3px dashed #2d6cdf;background:rgba(45,108,223,.12);' +
        'font:bold 16px sans-serif;color:#1d4fae}</style>' +
        '<div class="box">ここにドロップすると添付します</div>';
      document.documentElement.append(overlayHost);
    }
    const r = zone.getBoundingClientRect();
    Object.assign(overlayHost.shadowRoot.querySelector('.box').style, {
      left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px',
    });
  }

  function hideDropOverlay() {
    clearTimeout(hideTimer);
    if (overlayHost) overlayHost.remove();
    overlayHost = null;
  }

  function notify(message) {
    const host = document.createElement('div');
    const box = document.createElement('div');
    box.setAttribute('role', 'status');
    box.textContent = message;
    box.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483647;' +
      'padding:10px 14px;border-radius:6px;background:#222;color:#fff;font:14px sans-serif';
    host.attachShadow({ mode: 'open' }).append(box);
    document.documentElement.append(host);
    setTimeout(() => host.remove(), 4000);
  }

  // ファイルを1つ input に入れ、利用者が選んだときと同じイベントを送る
  function setInputFile(input, file) {
    const transfer = new DataTransfer();
    transfer.items.add(file);
    input.files = transfer.files;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // ドロップされたものを、ファイルとフォルダーに分ける（drop の中で同期的に呼ぶ）
  function splitFolders(dataTransfer) {
    const files = [];
    let folders = 0;
    for (const item of dataTransfer.items) {
      if (item.kind !== 'file') continue;
      const entry = item.webkitGetAsEntry ? item.webkitGetAsEntry() : null;
      if (entry && entry.isDirectory) { folders++; continue; }
      const file = item.getAsFile();
      if (file) files.push(file);
    }
    return { files, folders };
  }

  // 空いている file input を上から使い、入りきらない分は追加しない
  function attachToEmptyInputs(zone, dataTransfer) {
    const { files, folders } = splitFolders(dataTransfer);
    const empty = [...zone.querySelectorAll('input[type="file"]')]
      .filter((input) => !input.disabled && input.files.length === 0);
    const accepted = files.slice(0, empty.length);
    accepted.forEach((file, i) => setInputFile(empty[i], file));

    let message = accepted.length + '件を添付しました。';
    if (files.length > accepted.length) message += '空き欄が足りず、' + (files.length - accepted.length) + '件は追加していません。';
    if (folders) message += 'フォルダー' + folders + '件は対象外です。';
    notify(message);
  }

  function onDragOver(event) {
    if (!hasFiles(event)) return;
    const zone = findAttachZone();
    if (!zone || !zone.contains(event.target)) return; // 添付欄の外では何もしない

    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
    showDropOverlay(zone);
  }

  function onDragLeave() {
    // 子要素をまたぐたびに起きるので、少し待ってから消す（dragover が来たら取り消される）
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hideDropOverlay, 150);
  }

  function onDrop(event) {
    if (!hasFiles(event)) return;
    const zone = findAttachZone();
    if (!zone || !zone.contains(event.target)) { hideDropOverlay(); return; }

    event.preventDefault();
    hideDropOverlay();
    attachToEmptyInputs(zone, event.dataTransfer);
  }

  document.addEventListener('dragover', onDragOver, true);
  document.addEventListener('dragleave', onDragLeave, true);
  document.addEventListener('drop', onDrop, true);
  document.addEventListener('dragend', hideDropOverlay, true);
  window.addEventListener('blur', hideDropOverlay);
})();
