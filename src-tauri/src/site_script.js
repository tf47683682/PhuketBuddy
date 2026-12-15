// 注入到应用内站点窗口的脚本：右下角/左下角悬浮一个「在浏览器中打开」按钮
(function () {
  if (window.__pb_open_btn_installed) return;
  window.__pb_open_btn_installed = true;

  function ensure() {
    if (document.getElementById('__pb_open_btn')) return;
    try {
      var b = document.createElement('button');
      b.id = '__pb_open_btn';
      b.type = 'button';
      b.title = '在系统浏览器中打开当前页面';
      b.textContent = '在浏览器中打开';
      b.style.cssText =
        'position:fixed;left:14px;bottom:14px;z-index:2147483647;' +
        'padding:9px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.28);' +
        'background:rgba(11,44,52,.92);color:#eaf6f5;' +
        'font:12px/1 "Segoe UI","Microsoft YaHei UI",sans-serif;cursor:pointer;' +
        'box-shadow:0 6px 20px rgba(0,0,0,.4);backdrop-filter:blur(6px);';
      b.onclick = function () {
        try {
          var u = new URL(location.href);
          u.searchParams.set('__pb_open', '1');
          location.href = u.toString();
        } catch (e) {}
      };
      (document.body || document.documentElement).appendChild(b);
    } catch (e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensure);
  } else {
    ensure();
  }
  // SPA 重新渲染时可能把按钮删掉，定时补回
  setInterval(ensure, 2000);
})();
