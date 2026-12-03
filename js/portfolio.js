/* ==========================================================================
   ФАЙЛ: js/portfolio.js
   НАЗНАЧЕНИЕ: Фильтрация примеров работ и показ технического паспорта объекта
   ========================================================================== */

(function () {
  'use strict';

  var PASSPORTS = {
    p1: {
      title: 'Сборка и монтаж ГРЩ 1250 А в логистическом комплексе',
      desc: 'Выполнена разработка рабочей документации ЭОМ, сборка секционированного ГРЩ 1250 А с АВР на медных шинах, прокладка кабельных трасс в лотках и приёмо-сдаточные испытания электролабораторией.',
      meta: 'Категория: Промышленный электромонтаж • Срок: 24 дня • Гарантия: 5 лет'
    },
    p2: {
      title: 'Возведение административно-офисного здания (3 200 м²)',
      desc: 'Полный строительный цикл: устройство монолитного железобетонного каркаса, монтаж фасадного остекления, разводка магистральных электросетей, освещения и сдача комиссии.',
      meta: 'Категория: Генподряд и строительство • Срок: 8 месяцев • Гарантия: 10 лет'
    },
    p3: {
      title: 'Загородный коттедж 260 м² под ключ с инженерными сетями',
      desc: 'Устройство утеплённой шведской плиты (УШП), кладка стен из керамических блоков, монтаж фальцевой кровли, сборка щита на 48 модулей, архитектурная подсветка фасада и участка.',
      meta: 'Категория: Малоэтажное строительство и ЭОМ • Срок: 5 месяцев • Гарантия: 10 лет'
    },
    p4: {
      title: 'Реконструкция силовых электросетей машиностроительного цеха',
      desc: 'Демонтаж старой проводки без остановки производства, монтаж 1 400 п.м. кабельных трасс, подключение кран-балок и ЧПУ-станков, устройство глубинного контура заземления.',
      meta: 'Категория: Промышленный электромонтаж • Срок: 30 дней • Гарантия: 5 лет'
    },
    p5: {
      title: 'Инженерная электрика и АВР с генератором для резиденции 410 м²',
      desc: 'Сборка силового распределительного щита с реле выбора фаз, системой автоматического ввода резерва (ДГУ 25 кВ·А), прокладка 3,8 км кабеля ППГнг(А)-HF.',
      meta: 'Категория: Частный электромонтаж • Срок: 18 дней • Гарантия: 5 лет'
    },
    p6: {
      title: 'Складской терминал 1 850 м² с промышленными полами',
      desc: 'Монтаж стального каркаса и ограждающих сэндвич-панелей, заливка бетонного пола с упрочнённым верхним слоем (топпинг), монтаж щитовой и прожекторного освещения.',
      meta: 'Категория: Промышленное строительство • Срок: 4,5 месяца • Гарантия: 10 лет'
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    var filterBtns = document.querySelectorAll('[data-portfolio-filter]');
    var cards = document.querySelectorAll('#portfolio-grid .project-card');
    var detailBtns = document.querySelectorAll('[data-project-detail]');

    var pTitle = document.getElementById('passport-title');
    var pDesc = document.getElementById('passport-desc');
    var pMeta = document.getElementById('passport-meta');
    var passportBox = document.getElementById('project-passport');

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-portfolio-filter') || 'all';
        filterBtns.forEach(function (button) {
          var active = button === btn;
          button.classList.toggle('portfolio__filter-btn--active', active);
          button.setAttribute('aria-pressed', String(active));
        });

        cards.forEach(function (card) {
          var cardCat = card.getAttribute('data-pcat');
          card.classList.toggle('project-card--hidden', cat !== 'all' && cardCat !== cat);
        });
      });
    });

    detailBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-project-detail');
        var info = PASSPORTS[id];
        if (!info || !pTitle || !pDesc || !pMeta) return;
        pTitle.textContent = info.title;
        pDesc.textContent = info.desc;
        pMeta.textContent = info.meta;
        if (passportBox) {
          pTitle.focus({ preventScroll: true });
          passportBox.scrollIntoView({ block: 'start' });
        }
        if (window.showSetiToast) {
          window.showSetiToast('Открыт технический паспорт: ' + info.title);
        }
      });
    });
  });
})();
