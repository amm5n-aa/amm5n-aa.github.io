
(function () {
  "use strict";

  /* ---------- 移动端导航折叠 ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.getElementById("primary-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navToggle.setAttribute("aria-label", expanded ? "展开导航菜单" : "收起导航菜单");
      siteNav.classList.toggle("open", !expanded);
    });
    siteNav.addEventListener("click", function (e) {
      if (e.target && e.target.tagName === "A" && window.innerWidth < 900) {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "展开导航菜单");
      }
    });
  }

  /* ---------- Toast ---------- */
  var toast = document.getElementById("toast");
  var toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2000);
  }

  /* ---------- 工具搜索 + 标签筛选 ---------- */
  var searchInput = document.getElementById("tool-search");
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var cards = Array.prototype.slice.call(document.querySelectorAll(".tool-card"));
  var emptyState = document.getElementById("empty-state");
  var countNum = document.getElementById("count-num");
  var currentFilter = "all";

  function applyFilter() {
    var q = (searchInput && searchInput.value ? searchInput.value : "").trim().toLowerCase();
    var visible = 0;
    cards.forEach(function (card) {
      var cat = (card.getAttribute("data-cat") || "").toLowerCase();
      var name = (card.getAttribute("data-name") || "").toLowerCase();
      var text = (card.textContent || "").toLowerCase();
      var matchCat = currentFilter === "all" || cat.indexOf(currentFilter.toLowerCase()) !== -1;
      var matchQ = q === "" || name.indexOf(q) !== -1 || text.indexOf(q) !== -1;
      var show = matchCat && matchQ;
      card.style.display = show ? "" : "none";
      if (show) visible++;
    });
    if (countNum) countNum.textContent = String(visible);
    if (emptyState) emptyState.classList.toggle("show", visible === 0);
  }

  if (searchInput) {
    searchInput.addEventListener("input", applyFilter);
    searchInput.addEventListener("search", applyFilter);
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
      chip.setAttribute("aria-pressed", "true");
      currentFilter = chip.getAttribute("data-filter") || "all";
      applyFilter();
    });
  });

  /* ---------- 点赞 / 收藏 ---------- */
  Array.prototype.slice.call(document.querySelectorAll(".like-btn")).forEach(function (btn) {
    btn.addEventListener("click", function () {
      var numEl = btn.querySelector(".like-num");
      var liked = btn.getAttribute("aria-pressed") === "true";
      var base = parseInt(btn.getAttribute("data-base") || "0", 10);
      if (!base) {
        base = parseInt(numEl.textContent, 10) || 0;
        btn.setAttribute("data-base", String(base));
      }
      if (liked) {
        btn.setAttribute("aria-pressed", "false");
        btn.classList.remove("liked");
        numEl.textContent = String(Math.max(0, base - 1));
      } else {
        btn.setAttribute("aria-pressed", "true");
        btn.classList.add("liked");
        numEl.textContent = String(base + 1);
        showToast("已点赞，感谢你的反馈");
      }
    });
  });

  Array.prototype.slice.call(document.querySelectorAll(".save-btn")).forEach(function (btn) {
    btn.addEventListener("click", function () {
      var saved = btn.getAttribute("aria-pressed") === "true";
      btn.setAttribute("aria-pressed", String(!saved));
      btn.classList.toggle("saved", !saved);
      btn.textContent = saved ? "☆ 收藏" : "★ 已收藏";
      showToast(saved ? "已取消收藏" : "已加入收藏列表");
    });
  });

  /* ---------- FAQ 展开折叠 ---------- */
  Array.prototype.slice.call(document.querySelectorAll(".faq-q")).forEach(function (q) {
    q.addEventListener("click", function () {
      var expanded = q.getAttribute("aria-expanded") === "true";
      var panel = q.nextElementSibling;
      q.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.classList.toggle("open", !expanded);
    });
  });

  /* ---------- 回到顶部 ---------- */
  var toTop = document.getElementById("to-top");
  function updateToTop() {
    if (!toTop) return;
    var show = window.pageYOffset > 420;
    toTop.classList.toggle("show", show);
  }
  window.addEventListener("scroll", updateToTop, { passive: true });
  updateToTop();
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* 初始化筛选状态 */
  applyFilter();
})();
