(function () {
  const isMobile = window.matchMedia("(max-width: 768px)").matches;
  document.documentElement.dataset.wallpaper = isMobile ? "mobile" : "default";
})();