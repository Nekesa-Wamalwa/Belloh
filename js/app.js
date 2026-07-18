(function () {
  var navToggle = document.querySelector("[data-nav-toggle]");
  var navMenu = document.querySelector("[data-nav-menu]");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var revealItems = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-counter]"));

  function closeMenu() {
    document.body.classList.remove("menu-open");

    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open menu");
    }
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = document.body.classList.toggle("menu-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  function animateCounter(counter) {
    if (counter.dataset.counted === "true") {
      return;
    }

    counter.dataset.counted = "true";

    var target = Number(counter.dataset.target || "0");
    var suffix = counter.dataset.suffix || "";
    var duration = 1200;
    var startTime = performance.now();

    function tick(now) {
      var progress = Math.min((now - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.round(target * eased);
      counter.textContent = current.toLocaleString() + suffix;

      if (progress < 1) {
        window.requestAnimationFrame(tick);
      }
    }

    window.requestAnimationFrame(tick);
  }

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });

    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.45 });

    counters.forEach(function (counter) {
      counterObserver.observe(counter);
    });

    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }

        var activeLink = document.querySelector('.nav-links a[href="#' + entry.target.id + '"]');
        navLinks.forEach(function (link) {
          link.classList.toggle("is-active", link === activeLink);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    Array.prototype.slice.call(document.querySelectorAll("main section[id], footer[id]")).forEach(function (section) {
      sectionObserver.observe(section);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
    counters.forEach(animateCounter);
  }
})();
