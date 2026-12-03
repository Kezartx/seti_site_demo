/* ==========================================================================
   ФАЙЛ: js/services.js
   НАЗНАЧЕНИЕ: Фильтрация и поиск по карточкам услуг (.service-card)
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var filterBtns = document.querySelectorAll('[data-service-filter]');
    var searchInput = document.getElementById('service-search-input');
    var cards = document.querySelectorAll('#services-grid .service-card');
    var emptyMessage = document.getElementById('services-empty');

    if (!searchInput || !emptyMessage) return;

    var activeCategory = 'all';

    function applyServiceFilter() {
      var query = searchInput.value.toLowerCase().trim().replace(/ё/g, 'е');
      var hasResults = false;
      cards.forEach(function (card) {
        var cat = card.getAttribute('data-category');
        var text = card.textContent.toLowerCase().replace(/ё/g, 'е');
        var matchesCat = activeCategory === 'all' || cat === activeCategory;
        var matches = matchesCat && text.includes(query);
        card.classList.toggle('service-card--hidden', !matches);
        if (matches) hasResults = true;
      });
      emptyMessage.textContent = hasResults ? '' : 'Услуги не найдены. Измените запрос или выберите другую категорию.';
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCategory = btn.getAttribute('data-service-filter') || 'all';
        filterBtns.forEach(function (button) {
          var active = button === btn;
          button.classList.toggle('catalog__filter-btn--active', active);
          button.setAttribute('aria-pressed', String(active));
        });
        applyServiceFilter();
      });
    });

    searchInput.addEventListener('input', applyServiceFilter);
    applyServiceFilter();
  });
})();
