// 依內嵌頁實際高度調整 iframe，避免出現內部捲軸
(function () {
  function fit(f) {
    try {
      var d = f.contentDocument; if (!d) return;
      var h = Math.max(d.documentElement.scrollHeight, d.body ? d.body.scrollHeight : 0);
      f.style.height = h + 'px';
    } catch (e) {}
  }
  document.querySelectorAll('iframe.embed').forEach(function (f) {
    f.addEventListener('load', function () { fit(f); setTimeout(function () { fit(f); }, 800); setTimeout(function () { fit(f); }, 2500); });
    window.addEventListener('resize', function () { fit(f); });
  });
})();
