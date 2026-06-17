/* Academy interactivity: mobile nav, checklist persistence, module progress */
(function () {
  // Mobile sidebar toggle
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-nav-toggle]")) {
      document.querySelector(".sidebar")?.classList.toggle("open");
    } else if (!e.target.closest(".sidebar") && !e.target.closest("[data-nav-toggle]")) {
      document.querySelector(".sidebar")?.classList.remove("open");
    }
  });

  // Persisted checklists — any <li> inside .checklist[data-store]
  document.querySelectorAll(".checklist[data-store]").forEach(function (list) {
    var key = "academy:" + list.dataset.store;
    var saved = JSON.parse(localStorage.getItem(key) || "{}");
    var items = Array.prototype.slice.call(list.querySelectorAll("li"));
    items.forEach(function (li, i) {
      var input = li.querySelector("input[type=checkbox]");
      if (!input) return;
      var id = li.dataset.id || String(i);
      if (saved[id]) { input.checked = true; li.classList.add("done"); }
      function sync() {
        li.classList.toggle("done", input.checked);
        saved[id] = input.checked;
        localStorage.setItem(key, JSON.stringify(saved));
        updateProgress(list);
      }
      li.addEventListener("click", function (e) {
        if (e.target.tagName !== "INPUT") { input.checked = !input.checked; }
        sync();
      });
      input.addEventListener("change", sync);
    });
    updateProgress(list);
  });

  function updateProgress(list) {
    var bar = document.querySelector('[data-progress-for="' + (list.dataset.store || "") + '"]');
    if (!bar) return;
    var boxes = list.querySelectorAll("input[type=checkbox]");
    var done = list.querySelectorAll("input[type=checkbox]:checked").length;
    var pct = boxes.length ? Math.round((done / boxes.length) * 100) : 0;
    bar.querySelector("div").style.width = pct + "%";
    var label = bar.querySelector("[data-progress-label]");
    if (label) label.textContent = done + " / " + boxes.length + " complete (" + pct + "%)";
  }

  // Highlight active nav link by filename
  var page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(function (a) {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });
})();
