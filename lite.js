// 低配设备保护：满足下面任一条件就进入“精简模式”，关掉 3D 几何体、粒子和鼠标拖尾，只保留背景和卡片。
//   1. 访客浏览器开启了省流量模式
//   2. 设备内存不超过 2GB，或 CPU 不超过 2 核
//   3. 页面打开后实测帧率持续低于 20 帧/秒
// （不再因为系统关闭了动画效果就进入精简模式：很多 Windows 电脑默认就关着，会误伤。）
// 想强制测试：网址后面加 ?lite=1 进入精简模式，加 ?lite=0 强制关闭保护。
(function () {
  var q = /[?&]lite=([01])/.exec(location.search);
  var force = q ? q[1] : null;
  var enter = function () {
    if (window.__LITE) return;
    window.__LITE = true;
    document.documentElement.classList.add("lite");
  };
  if (force === "1") return enter();
  if (force === "0") return;
  var nav = navigator, conn = nav.connection || {};
  if (conn.saveData || (nav.deviceMemory && nav.deviceMemory <= 2) ||
      (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2)) return enter();

  // 实测帧率：等页面稳定 2.5 秒后连续测 3 秒。期间页面被切到后台就作废（后台标签页本来就会降帧）。
  window.addEventListener("load", function () {
    setTimeout(function () {
      if (document.hidden) return;
      var frames = 0, start = performance.now(), spoiled = false;
      var onHide = function () { spoiled = true; };
      document.addEventListener("visibilitychange", onHide);
      var tick = function (now) {
        frames++;
        if (now - start < 3000) return requestAnimationFrame(tick);
        document.removeEventListener("visibilitychange", onHide);
        if (!spoiled && !document.hidden && frames / ((now - start) / 1000) < 20) enter();
      };
      requestAnimationFrame(tick);
    }, 2500);
  });
})();
