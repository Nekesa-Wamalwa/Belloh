(function () {
  var timer = document.getElementById("recTimer");
  var seconds = 0;

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function renderTimer() {
    var hours = Math.floor(seconds / 3600);
    var minutes = Math.floor((seconds % 3600) / 60);
    var secs = seconds % 60;
    timer.textContent = pad(hours) + ":" + pad(minutes) + ":" + pad(secs);
  }

  if (!timer) {
    return;
  }

  renderTimer();
  window.setInterval(function () {
    seconds += 1;
    renderTimer();
  }, 1000);
})();
