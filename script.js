(function () {
  "use strict";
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
