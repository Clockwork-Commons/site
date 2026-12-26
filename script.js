(function () {
  "use strict";
  // The phone menu: the masthead's links fold behind a Menu button on a narrow screen.
  var menuBtn = document.querySelector(".masthead .menu-btn");
  if (menuBtn) {
    var menuNav = menuBtn.parentElement;
    var setMenu = function (open) {
      menuNav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    };
    document.documentElement.classList.add("has-menu");
    menuBtn.hidden = false;
    menuBtn.addEventListener("click", function () { setMenu(!menuNav.classList.contains("open")); });
    menuNav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("click", function (e) { if (!menuNav.contains(e.target)) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuNav.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
    });
  }
  // A faded cover shows its color and "In development" on hover. With no mouse, a tap does it, and a second tap puts it back.
  if (window.matchMedia("(hover: none)").matches) {
    document.addEventListener("click", function (e) {
      var tapped = e.target.closest(".covers .faded");
      document.querySelectorAll(".covers .faded.is-open").forEach(function (li) { if (li !== tapped) li.classList.remove("is-open"); });
      if (tapped && !e.target.closest("a")) tapped.classList.toggle("is-open");
    });
  }
  // Copy buttons: copy the text of the element named in data-copy-from.
  document.querySelectorAll("[data-copy-from]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var source = document.getElementById(btn.getAttribute("data-copy-from"));
      var status = btn.parentElement.querySelector(".copy-status");
      if (!source) return;
      var text = source.textContent.replace(/\s+/g, " ").trim();
      var say = function (msg) {
        if (!status) return;
        status.textContent = msg;
        clearTimeout(btn._t);
        btn._t = setTimeout(function () { status.textContent = ""; }, 3000);
      };
      var selectIt = function () {
        var range = document.createRange();
        range.selectNodeContents(source);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        say("Selected. Press Ctrl+C or ⌘C to copy.");
      };
      try {
        navigator.clipboard.writeText(text).then(function () { say("Copied"); }, selectIt);
      } catch (e) {
        selectIt();
      }
    });
  });
})();
