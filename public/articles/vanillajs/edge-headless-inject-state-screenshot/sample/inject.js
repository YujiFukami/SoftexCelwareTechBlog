// inject.js（コピー側だけに入れる）
window.addEventListener("load", () => setTimeout(async () => {
  const p = new URLSearchParams(location.search);

  if (p.get("tab")) switchTab(p.get("tab"));  // アプリの関数をそのまま呼ぶ

  if (p.get("img")) {                           // ファイル選択欄にファイルを入れる
    const b = await (await fetch("sample.png")).blob();
    const dt = new DataTransfer();
    dt.items.add(new File([b], "sample.png", { type: "image/png" }));
    const inp = document.getElementById("file-input");
    inp.files = dt.files;
    inp.dispatchEvent(new Event("change"));
  }

  const dy = +(p.get("drag") || 0);             // Pointer Eventsでドラッグを再現
  if (dy) setTimeout(() => {
    const h = document.getElementById("resize-handle");
    const r = h.getBoundingClientRect();
    const o = { pointerId: 1, bubbles: true, button: 0, clientY: r.top + 4 };
    h.dispatchEvent(new PointerEvent("pointerdown", o));
    h.dispatchEvent(new PointerEvent("pointermove", { ...o, clientY: o.clientY + dy }));
    h.dispatchEvent(new PointerEvent("pointerup", { ...o, clientY: o.clientY + dy }));
  }, 600);
}, 300));
