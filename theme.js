(function () {
  "use strict";

  var KEY = "theme";
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var listeners = [];

  function stored() {
    try {
      var t = localStorage.getItem(KEY);
      return t === "light" || t === "dark" ? t : null;
    } catch (e) { return null; }
  }

  function current() {
    return stored() || (media && media.matches ? "dark" : "light");
  }

  function apply(t) {
    root.dataset.theme = t;
    listeners.forEach(function (fn) { fn(t); });
  }

  apply(current());

  if (media) {
    var follow = function () { if (!stored()) apply(current()); };
    if (media.addEventListener) media.addEventListener("change", follow);
    else if (media.addListener) media.addListener(follow);
  }

  window.Theme = {
    get: function () { return root.dataset.theme; },
    toggle: function () {
      var t = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem(KEY, t); } catch (e) {}
      apply(t);
    },
    onChange: function (fn) { listeners.push(fn); }
  };
})();
