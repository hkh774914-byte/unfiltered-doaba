/* ==========================================================================
   CATEGORY FILTERING (filter.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterItems = document.querySelectorAll('[data-category]');

  if (filterBtns.length === 0 || filterItems.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedCategory = btn.getAttribute('data-filter');

      // Update active state on buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Filter cards smoothly
      filterItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (selectedCategory === 'all' || itemCategory === selectedCategory) {
          item.style.display = '';
          item.style.opacity = '1';
          item.style.transform = 'none';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Check URL parameters on load (e.g. ?category=people)
  const urlParams = new URLSearchParams(window.location.search);
  const catParam = urlParams.get('category');
  if (catParam) {
    const matchingBtn = document.querySelector(`.filter-btn[data-filter="${catParam}"]`);
    if (matchingBtn) {
      matchingBtn.click();
    }
  }
});
