/* ==========================================================================
   Indonesian Tourism - Shared UI & Filter Scripts
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  initMobileNav();
  initCategoryFilter();
});

function initMobileNav() {
  const toggleBtn = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener("click", function () {
    navLinks.classList.toggle("open");
    const expanded = navLinks.classList.contains("open");
    toggleBtn.setAttribute("aria-expanded", String(expanded));
  });
}

function initCategoryFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const filterItems = document.querySelectorAll("[data-category]");
  if (!filterButtons.length || !filterItems.length) return;

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const target = btn.getAttribute("data-filter");

      filterButtons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");

      filterItems.forEach(function (item) {
        const category = item.getAttribute("data-category");
        if (target === "all" || category === target) {
          item.style.display = "flex";
        } else {
          item.style.display = "none";
        }
      });
    });
  });
}
