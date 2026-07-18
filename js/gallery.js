(function () {
  var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
  var lightbox = document.getElementById("lightbox");

  if (!triggers.length || !lightbox) {
    return;
  }

  var image = lightbox.querySelector("img");
  var title = lightbox.querySelector("figcaption strong");
  var meta = lightbox.querySelector("figcaption span");
  var closeButton = lightbox.querySelector("[data-lightbox-close]");
  var prevButton = lightbox.querySelector("[data-lightbox-prev]");
  var nextButton = lightbox.querySelector("[data-lightbox-next]");
  var activeIndex = 0;

  function setImage(index) {
    var trigger = triggers[index];
    activeIndex = index;
    image.src = trigger.dataset.lightbox;
    image.alt = trigger.querySelector("img").alt || "";
    title.textContent = trigger.dataset.title || "";
    meta.textContent = trigger.dataset.meta || "";
  }

  function openLightbox(index) {
    setImage(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    closeButton.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    triggers[activeIndex].focus();
  }

  function showNext(step) {
    var nextIndex = (activeIndex + step + triggers.length) % triggers.length;
    setImage(nextIndex);
  }

  triggers.forEach(function (trigger, index) {
    trigger.addEventListener("click", function () {
      openLightbox(index);
    });
  });

  closeButton.addEventListener("click", closeLightbox);
  prevButton.addEventListener("click", function () {
    showNext(-1);
  });
  nextButton.addEventListener("click", function () {
    showNext(1);
  });

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (!lightbox.classList.contains("is-open")) {
      return;
    }

    if (event.key === "Escape") {
      closeLightbox();
    }

    if (event.key === "ArrowRight") {
      showNext(1);
    }

    if (event.key === "ArrowLeft") {
      showNext(-1);
    }
  });
})();
