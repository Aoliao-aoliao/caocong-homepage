// 测量卡片实际高度，交给 adaptive.css 计算时钟和留白的缩放。
// 按钮增减导致卡片变高或变矮时会自动跟着调整，不需要手动改数值。
(function () {
  var card = document.querySelector(".glass-card");
  if (!card) return;
  var update = function () {
    document.documentElement.style.setProperty("--card-h", card.offsetHeight + "px");
  };
  update();
  window.addEventListener("resize", update);
  if (window.ResizeObserver) new ResizeObserver(update).observe(card);
})();
