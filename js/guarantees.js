/* ==========================================================================
   ФАЙЛ: js/guarantees.js
   НАЗНАЧЕНИЕ: Проверка гарантийного талона (.cert-checker) и FAQ-аккордеон (.faq)
   ========================================================================== */

(function () {
  'use strict';

  var DEMO_CERTS = [
    {
      code: 'СЕТИ-2025-104',
      info: 'Договор <strong>СЕТИ-2025-104</strong> активен • Объект: Коттедж 260 м² (ЭОМ + КЖ) • Гарантия действует до: <strong>14.10.2035</strong>.'
    },
    {
      code: 'СЕТИ-2026-019',
      info: 'Договор <strong>СЕТИ-2026-019</strong> активен • Объект: Сборка и монтаж ГРЩ 1250 А • Гарантия действует до: <strong>22.03.2031</strong>.'
    },
    {
      code: 'СЕТИ-2024-312',
      info: 'Договор <strong>СЕТИ-2024-312</strong> активен • Объект: Складской комплекс 1 850 м² • Гарантия действует до: <strong>05.08.2034</strong>.'
    }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    // 1. Проверка сертификата
    var form = document.getElementById('warranty-check-form');
    var input = document.getElementById('warranty-code-input');
    var result = document.getElementById('warranty-check-result');
    var demoBtn = document.getElementById('warranty-demo-btn');
    var demoIdx = 0;

    if (form && input && result) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var code = input.value.trim().toUpperCase();
        if (!code) {
          result.textContent = 'Пожалуйста, введите номер договора для проверки.';
          return;
        }
        var found = DEMO_CERTS.find(function (c) {
          return c.code === code;
        });
        if (found) {
          result.innerHTML = found.info;
        } else {
          result.textContent = 'Такого номера нет в демонстрационном реестре.';
        }
      });
    }

    if (demoBtn && input && result) {
      demoBtn.addEventListener('click', function () {
        demoIdx = (demoIdx + 1) % DEMO_CERTS.length;
        input.value = DEMO_CERTS[demoIdx].code;
        result.innerHTML = DEMO_CERTS[demoIdx].info;
      });
    }

    // 2. Аккордеон FAQ
    var faqBtns = document.querySelectorAll('[data-faq-btn]');
    faqBtns.forEach(function (btn) {
      var item = btn.closest('.faq__item');
      var icon = item.querySelector('.faq__icon');
      btn.addEventListener('click', function () {
        var isOpen = item.classList.toggle('faq__item--open');
        btn.setAttribute('aria-expanded', String(isOpen));
        if (icon) {
          icon.textContent = isOpen ? '−' : '+';
        }
      });
    });
  });
})();
