/* ==========================================================================
   ФАЙЛ: js/index.js
   НАЗНАЧЕНИЕ: Интерактивные вкладки блока преимуществ (.advantages) на Главной
   ========================================================================== */

(function () {
  'use strict';

  // Данные вкладок (вы можете легко изменить тексты здесь)
  var ADVANTAGES_DATA = {
    norms: {
      title: 'Инженерный контроль по ПУЭ-7, СП и ГОСТ',
      text: 'Каждый узел проходит трёхуровневую приёмку: прорабом участка, инженером технического надзора и электролабораторией. Мы используем только сертифицированный кабель ГОСТ (ВВГнг-LS, ППГнг-HF) и бетон заводского изготовления с паспортами качества каждой партии.',
      badges: [
        'Акт скрытых работ на каждый этап',
        'Тепловизионный контроль щитов',
        'Исполнительная схема в подарок'
      ]
    },
    fixed: {
      title: 'Твёрдая смета без скрытых доплат в ходе работ',
      text: 'После утверждения проекта и спецификации итоговая стоимость фиксируется в договоре подряда. Цена не меняется в процессе монтажа или строительства — все расчёты прозрачны до каждого метра кабеля и кубометра бетона.',
      badges: [
        'Детализация до каждой позиции',
        'Фиксация цены в договоре',
        'Прозрачный график платежей'
      ]
    },
    supply: {
      title: 'Прямые поставки кабеля, щитового оборудования и бетона',
      text: 'Компания «СЕТИ» является официальным партнёром ведущих производителей электротехники и строительных материалов. Наши заказчики получают оптовую скидку до 18% и защиту от контрафакта.',
      badges: [
        'Сертификаты соответствия на материалы',
        'Скидка от дистрибьюторов до 18%',
        'Собственная логистика и разгрузка'
      ]
    },
    stages: {
      title: 'Поэтапная оплата только за фактически выполненный объём',
      text: 'Мы не требуем 100% предоплаты за работы. Оплата разбивается на понятные технологические этапы: вы принимаете работу по акту КС-2/КС-3 и только после проверки оплачиваете закрытый этап.',
      badges: [
        'Приёмка каждого этапа по чек-листу',
        'Фото- и видеоотчёты каждую неделю',
        'Официальный договор для физ. и юр. лиц'
      ]
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    var tabs = document.querySelectorAll('[data-adv-tab]');
    var titleEl = document.getElementById('adv-title');
    var textEl = document.getElementById('adv-text');
    var listEl = document.getElementById('adv-list');

    if (!tabs.length || !titleEl || !textEl || !listEl) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-adv-tab');
        var data = ADVANTAGES_DATA[key];
        if (!data) return;

        tabs.forEach(function (button) {
          var active = button === tab;
          button.classList.toggle('advantages__tab--active', active);
          button.setAttribute('aria-pressed', String(active));
        });

        titleEl.textContent = data.title;
        textEl.textContent = data.text;
        listEl.innerHTML = data.badges
          .map(function (b) {
            return '<div class="advantages__highlight-box">' + b + '</div>';
          })
          .join('');
      });
    });
  });
})();
