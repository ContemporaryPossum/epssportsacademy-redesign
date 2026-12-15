/* EPS Sports Academy: small, dependency-free behaviours. */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var body = document.body, root = document.documentElement;
  var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var WHATSAPP = "60122326372";
  var CAREERS_EMAIL = "operations@epsacademy.com";
  var PORTAL = "https://epssportsacademy.gymmasteronline.com/portal/membership/";

  var wa = function (text) { return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text); };
  /* Page width without the scrollbar, so full-bleed rows line up with the grid. */
  var setVw = function () { root.style.setProperty("--vw", root.clientWidth + "px"); };
  setVw();
  window.addEventListener("resize", setVw);

  var play = function (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); };

  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Header turns solid once the page scrolls ---------- */
  var header = $("[data-header]"), float = $(".wa-float"), finder = $(".finder");
  var ticking = false;
  function onScroll() {
    ticking = false;
    if (header) header.classList.toggle("is-solid", window.scrollY > 40);
    // Keep the WhatsApp button off the class finder's own button.
    if (float && finder) {
      var r = finder.getBoundingClientRect();
      float.classList.toggle("is-hidden", r.bottom > window.innerHeight - 110);
    }
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Mobile menu ---------- */
  var burger = $(".burger"), menu = $(".mobile-menu");
  function setMenu(open) {
    body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    menu.inert = !open;
  }
  if (burger && menu) {
    burger.addEventListener("click", function () { setMenu(!body.classList.contains("menu-open")); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && body.classList.contains("menu-open")) { setMenu(false); burger.focus(); } });
    matchMedia("(min-width: 961px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });
  }

  /* ---------- Hero film ---------- */
  var film = $(".hero-video"), toggle = $("[data-film-toggle]");
  if (film && toggle) {
    var userPaused = reduceMotion;
    film.muted = true;
    var label = function () {
      toggle.setAttribute("aria-label", userPaused ? "Play background video" : "Pause background video");
      $("use", toggle).setAttribute("href", userPaused ? "#i-play" : "#i-pause");
    };
    label();
    if (reduceMotion) film.pause(); else play(film);
    toggle.addEventListener("click", function () {
      userPaused = !userPaused;
      if (userPaused) film.pause(); else play(film);
      label();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        if (userPaused) return;
        if (en[0].isIntersecting) play(film); else film.pause();
      }, { threshold: 0.05 }).observe(film);
    }
  }

  /* ---------- Class finder ---------- */
  var form = $("[data-finder]");
  if (form) {
    var GROUPS = [["Kiddie", 4, 6], ["Junior", 7, 11], ["Teens", 12, 16]];
    var SPORTS = {
      football: { name: "Football", levels: GROUPS, locs: ["dpc", "knewton"], portal: "2717b8870835108ca21f69f38fbaac47", cta: "Book football trial" },
      swimming: { name: "Swimming", levels: [["Water Kiddies", 4, 6], ["Junior", 7, 11], ["Teens", 12, 16]], locs: ["dpc", "fairview", "knewton", "tropicana"], portal: "c1be734aea3b7e0c11adc3772ee6f77e", cta: "Book swimming trial" },
      camp: { name: "Holiday Camp", levels: [["", 4, 12]], locs: ["dpc", "knewton"] }
    };
    // [label in the dropdown, full name in the result]
    var LOCS = {
      dpc: ["Desa Park City", "Desa Park City"],
      fairview: ["Fairview, Wangsa Maju", "Fairview International School, Wangsa Maju"],
      knewton: ["Knewton, Rawang", "Knewton Global Schools, Rawang"],
      tropicana: ["Tropicana, PJ", "Tropicana Golf & Country Club, PJ"]
    };
    var fillLocs = function (s) {
      var sel = form.elements.loc, keep = sel.value;
      if (sel.getAttribute("data-for") === form.elements.sport.value) return;
      sel.innerHTML = "";
      s.locs.forEach(function (k) { var o = document.createElement("option"); o.value = k; o.textContent = LOCS[k][0]; sel.appendChild(o); });
      if (s.locs.indexOf(keep) > -1) sel.value = keep;
      sel.setAttribute("data-for", form.elements.sport.value);
    };
    var out = $("[data-finder-result]", form), go = $("[data-finder-go]", form);
    var show = function (title, sub, cta, href) {
      $("strong", out).textContent = title;
      $("span", out).textContent = sub;
      go.textContent = cta;
      go.setAttribute("href", href);
      if (/^https/.test(href)) { go.target = "_blank"; go.rel = "noopener"; } else { go.removeAttribute("target"); go.removeAttribute("rel"); }
    };
    var update = function () {
      var s = SPORTS[form.elements.sport.value], age = +form.elements.age.value;
      fillLocs(s);
      var at = " at " + LOCS[form.elements.loc.value][1];
      var level = s.levels.filter(function (l) { return age >= l[1] && age <= l[2]; })[0];
      var first = s.levels[0][1], last = s.levels[s.levels.length - 1][2];
      if (level) {
        var ages = "Ages " + level[1] + "–" + level[2];
        if (s === SPORTS.camp) return show("Holiday Camp", ages + ", half or full day" + at, "See the next camp", "holiday-camp.html#next-camp");
        return show(s.name + (level[0] ? ", " + level[0] : ""), ages + ", 1-hour weekly class" + at, s.cta,
          s.portal ? PORTAL + s.portal : wa("Hi EPS! I'd like to arrange a " + s.name + " trial for my child (age " + age + ")" + at + "."));
      }
      return show(s.name + " is for ages " + first + "–" + last, "Our CCA classes run up to age 16", "See all activities", "cca.html");
    };
    form.addEventListener("change", update);
    form.addEventListener("submit", function (e) { e.preventDefault(); go.click(); });
    update();
  }

  /* ---------- Activity panels ---------- */
  $$("[data-panels]").forEach(function (wrap) {
    var panels = $$(".panel", wrap), inView = false, timer;
    var stacked = matchMedia("(max-width: 960px)");
    function run(p, on) {
      var v = $("video", p);
      if (!v || reduceMotion) return;
      if (on && inView) {
        if (!v.src) {
          v.muted = true;
          v.src = v.getAttribute("data-src");
          v.addEventListener("playing", function () { p.classList.add("is-playing"); });
        }
        play(v);
      } else v.pause();
    }
    function open(p) {
      panels.forEach(function (q) {
        var on = q === p;
        q.classList.toggle("is-open", on);
        $(".panel-name button", q).setAttribute("aria-expanded", on ? "true" : "false");
        run(q, on);
      });
    }
    panels.forEach(function (p) {
      $(".panel-name button", p).addEventListener("click", function () { open(p); });
      p.addEventListener("pointerenter", function (e) {
        if (e.pointerType !== "mouse" || stacked.matches) return;
        clearTimeout(timer);
        timer = setTimeout(function () { open(p); }, 90);
      });
      p.addEventListener("pointerleave", function () { clearTimeout(timer); });
    });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) {
      inView = en[0].isIntersecting;
      panels.forEach(function (p) { run(p, p.classList.contains("is-open")); });
    }, { threshold: 0.15 }).observe(wrap);
  });

  /* ---------- Sideways strips: arrows + drag ---------- */
  $$("[data-strip]").forEach(function (row) {
    var scope = row.closest("section");
    var prev = $("[data-strip-prev]", scope), next = $("[data-strip-next]", scope);
    var by = function (d) { row.scrollBy({ left: d * Math.min(row.clientWidth * 0.75, 900), behavior: reduceMotion ? "auto" : "smooth" }); };
    var sync = function () {
      if (prev) prev.disabled = row.scrollLeft < 8;
      if (next) next.disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 8;
    };
    if (prev) prev.addEventListener("click", function () { by(-1); });
    if (next) next.addEventListener("click", function () { by(1); });
    row.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    window.addEventListener("load", sync);
    sync();
    if (!finePointer) return;
    var down = false, startX = 0, startScroll = 0, moved = false;
    row.addEventListener("dragstart", function (e) { e.preventDefault(); });
    row.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button) return;
      down = true; moved = false; startX = e.clientX; startScroll = row.scrollLeft;
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 6) { moved = true; row.classList.add("is-dragging"); }
      if (moved) row.scrollLeft = startScroll - dx;
    });
    window.addEventListener("pointerup", function () {
      if (!down) return;
      down = false;
      setTimeout(function () { row.classList.remove("is-dragging"); moved = false; }, 40);
    });
    row.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  });

  /* ---------- Video modal (Google Drive player) ---------- */
  var modal = $(".video-modal"), lastFocus = null;
  function openVideo(id, title, wide) {
    lastFocus = document.activeElement;
    var box = $(".vm-frame", modal);
    $(".vm-dialog", modal).classList.toggle("is-wide", !!wide);
    box.innerHTML = '<div class="vm-loading">Loading video…</div>';
    var f = document.createElement("iframe");
    f.src = "https://drive.google.com/file/d/" + encodeURIComponent(id) + "/preview";
    f.allow = "autoplay; fullscreen";
    f.title = title || "EPS Sports Academy video";
    box.appendChild(f);
    $(".vm-title", modal).textContent = title || "";
    modal.inert = false;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    root.style.overflow = "hidden";
    setTimeout(function () { $(".vm-close", modal).focus(); }, 50);
  }
  function closeVideo() {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    modal.inert = true;
    root.style.overflow = "";
    setTimeout(function () { if (!modal.classList.contains("is-open")) $(".vm-frame", modal).innerHTML = ""; }, 300);
    if (lastFocus) lastFocus.focus();
  }
  if (modal) {
    document.addEventListener("click", function (e) {
      var t = e.target.closest("[data-video]");
      if (!t) return;
      e.preventDefault();
      openVideo(t.getAttribute("data-video"), t.getAttribute("data-title"), t.hasAttribute("data-wide"));
    });
    modal.addEventListener("click", function (e) { if (e.target === modal) closeVideo(); });
    $(".vm-close", modal).addEventListener("click", closeVideo);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeVideo(); });
  }

  /* ---------- CCA sub-navigation follows the page ---------- */
  var subnav = $("[data-subnav]");
  if (subnav && "IntersectionObserver" in window) {
    var links = $$("a", subnav);
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + en.target.id;
          a.classList.toggle("is-active", on);
          if (on) {
            a.setAttribute("aria-current", "true");
            var ul = $("ul", subnav);
            ul.scrollTo({ left: a.offsetLeft - ul.clientWidth / 2 + a.offsetWidth / 2, behavior: reduceMotion ? "auto" : "smooth" });
          } else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    $$(".act").forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Reveals ---------- */
  var reveals = $$("[data-reveal]");
  if (reveals.length && "IntersectionObserver" in window && !reduceMotion) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); rio.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -12% 0px" });
    reveals.forEach(function (el) { rio.observe(el); });
  } else reveals.forEach(function (el) { el.classList.add("is-in"); });

  /* ---------- Enquiry form -> WhatsApp ---------- */
  var enquiry = $("#enquiry-form");
  if (enquiry) enquiry.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!enquiry.reportValidity()) return;
    var v = function (n) { var f = enquiry.elements[n]; return f ? f.value.trim() : ""; };
    var lines = ["Hi EPS Sports Academy! I'd like to enquire.", "", "Parent: " + v("parent"), "Child's age: " + v("age"), "Programme: " + v("programme")];
    if (v("message")) lines.push("", v("message"));
    window.open(wa(lines.join("\n")), "_blank", "noopener");
  });

  /* ---------- Careers: role buttons + application -> email ---------- */
  var career = $("#career-form");
  if (career) {
    $$("[data-apply-role]").forEach(function (b) {
      b.addEventListener("click", function () {
        career.elements.role.value = b.getAttribute("data-apply-role");
        setTimeout(function () { career.elements.name.focus({ preventScroll: true }); }, 700);
      });
    });
    career.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!career.reportValidity()) return;
      var v = function (n) { var f = career.elements[n]; return f ? f.value.trim() : ""; };
      var lines = ["Hi EPS Sports Academy team,", "", "I'd like to apply for: " + v("role") + (v("sport") ? " (" + v("sport") + ")" : ""), "",
        "Name: " + v("name"), "Email: " + v("email"), "Phone / WhatsApp: " + v("phone"), "Experience: " + v("experience")];
      if (v("qualifications")) lines.push("Qualifications: " + v("qualifications"));
      if (v("link")) lines.push("LinkedIn / portfolio: " + v("link"));
      lines.push("", "Why EPS:", v("about"), "", "My CV is attached.", "", "Thank you,", v("name"));
      window.location.href = "mailto:" + CAREERS_EMAIL + "?subject=" + encodeURIComponent("Job application: " + v("role") + " - " + v("name")) + "&body=" + encodeURIComponent(lines.join("\n"));
      var status = $(".form-status", career);
      status.textContent = "Your email app should now be open with your application. Don't forget to attach your CV before sending. If nothing opened, email us at " + CAREERS_EMAIL + ".";
      status.classList.add("is-shown");
    });
  }
})();
