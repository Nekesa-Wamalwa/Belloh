(function () {
  var loader = document.querySelector("[data-loader]");
  var started = Date.now();
  var minimumTime = 900;

  function hideLoader() {
    if (!loader) {
      document.body.classList.remove("loading");
      return;
    }

    var elapsed = Date.now() - started;
    var remaining = Math.max(0, minimumTime - elapsed);

    window.setTimeout(function () {
      loader.classList.add("is-hidden");
      document.body.classList.remove("loading");
    }, remaining);
  }

  if (document.readyState === "complete") {
    hideLoader();
  } else {
    window.addEventListener("load", hideLoader, { once: true });
  }
})();
