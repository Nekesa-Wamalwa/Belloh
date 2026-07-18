(function () {
  var cursor = document.querySelector("[data-cursor]");
  var cursorText = cursor ? cursor.querySelector("span") : null;
  var finePointer = window.matchMedia("(pointer: fine)").matches;

  if (!cursor || !cursorText || !finePointer) {
    return;
  }

  function moveCursor(event) {
    cursor.style.left = event.clientX + "px";
    cursor.style.top = event.clientY + "px";
    cursor.classList.add("is-visible");
  }

  function enterTarget(event) {
    var target = event.target.closest("a, button, [data-cursor-label]");

    if (!target) {
      cursor.classList.remove("is-link");
      cursorText.textContent = "VIEW";
      return;
    }

    cursor.classList.add("is-link");
    cursorText.textContent = target.dataset.cursorLabel || "OPEN";
  }

  function leaveWindow() {
    cursor.classList.remove("is-visible");
  }

  document.addEventListener("mousemove", moveCursor);
  document.addEventListener("mouseover", enterTarget);
  document.addEventListener("mouseleave", leaveWindow);
})();
