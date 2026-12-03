/* ==========================================================================
   ФАЙЛ: js/calculator.js
   НАЗНАЧЕНИЕ: Расчёт сметы электромонтажа и строительства в реальном времени
   КАК МЕНЯТЬ ЦЕНЫ:
   Измените базовые ставки в константе RATES ниже — калькулятор пересчитает всё сам.
   ========================================================================== */

(function () {
  'use strict';

  // Базовые расценки компании «СЕТИ» (удобно менять в одном месте)
  var RATES = {
    electroPerSqm: 950,       // Базовая трассировка кабеля за 1 м²
    electroPerPoint: 850,     // Монтаж 1 электроточки (подрозетник + механизм)
    materialsMultiplier: 0.42,// Доля сертифицированных материалов от стоимости работ
    groundingCost: 18000,     // Контур заземления и молниезащита
    projectCost: 15000        // Инженерный проект ЭОМ / КЖ
  };

  function formatRub(val) {
    return val.toLocaleString('ru-RU') + '\u00a0₽';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var parameters = document.getElementById('calc-parameters');
    if (!parameters) return;

    var modeBtns = document.querySelectorAll('[data-calc-mode]');
    var objTypeEl = document.getElementById('calc-object-type');
    var areaEl = document.getElementById('calc-area');
    var areaValEl = document.getElementById('calc-area-val');
    var pointsEl = document.getElementById('calc-points');
    var pointsError = document.getElementById('calc-points-error');
    var shieldEl = document.getElementById('calc-shield');
    var foundEl = document.getElementById('calc-foundation');
    var wallsEl = document.getElementById('calc-walls');
    var matCheck = document.getElementById('calc-materials');
    var groundCheck = document.getElementById('calc-grounding');
    var projCheck = document.getElementById('calc-project');

    var electroBox = document.getElementById('calc-electro-fields');
    var buildBox = document.getElementById('calc-build-fields');
    var totalEl = document.getElementById('calc-total-price');
    var listEl = document.getElementById('calc-breakdown-list');
    var sendBtn = document.getElementById('calc-send-btn');
    var resetBtn = document.getElementById('calc-reset-btn');

    var currentMode = 'electro';

    function setMode(mode) {
      currentMode = mode;
      modeBtns.forEach(function (btn) {
        var active = btn.dataset.calcMode === mode;
        btn.classList.toggle('calc__mode-btn--active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      electroBox.classList.toggle('calc__subpanel--hidden', mode === 'build');
      buildBox.classList.toggle('calc__subpanel--hidden', mode === 'electro');
      pointsEl.disabled = mode === 'build';
    }

    function recalculate() {
      var area = areaEl.valueAsNumber;
      areaValEl.textContent = String(area);

      var invalidPoints = currentMode !== 'build' && !pointsEl.validity.valid;
      pointsError.hidden = !invalidPoints;
      pointsEl.setAttribute('aria-invalid', String(invalidPoints));
      sendBtn.disabled = invalidPoints;
      if (invalidPoints) {
        totalEl.textContent = '—';
        listEl.replaceChildren();
        return;
      }

      var objCoeff = Number(objTypeEl.value);
      var items = [];
      var baseSum = 0;

      // 1. Расчёт электромонтажа
      if (currentMode !== 'build') {
        var points = pointsEl.valueAsNumber;
        var shieldCost = Number(shieldEl.value);
        var cableWork = area * RATES.electroPerSqm * objCoeff;
        var pointsWork = points * RATES.electroPerPoint;

        items.push({ label: 'Кабельные трассы (' + area + ' м²)', cost: cableWork });
        items.push({ label: 'Монтаж электроточек (' + points + ' шт.)', cost: pointsWork });
        items.push({ label: 'Сборка и монтаж электрощита', cost: shieldCost });

        baseSum += cableWork + pointsWork + shieldCost;
      }

      // 2. Расчёт строительства
      if (currentMode !== 'electro') {
        var foundRate = Number(foundEl.value);
        var wallsRate = Number(wallsEl.value);
        var foundCost = area * foundRate;
        var wallsCost = area * wallsRate * objCoeff;

        if (foundCost > 0) {
          items.push({ label: 'Устройство фундамента (' + area + ' м²)', cost: foundCost });
        }
        items.push({ label: 'Возведение стен и коробки (' + area + ' м²)', cost: wallsCost });

        baseSum += foundCost + wallsCost;
      }

      // 3. Материалы и опции
      if (matCheck.checked) {
        var matCost = baseSum * RATES.materialsMultiplier;
        items.push({ label: 'Материалы ГОСТ с доставкой', cost: matCost });
      }

      if (groundCheck.checked) {
        items.push({ label: 'Контур заземления и защита', cost: RATES.groundingCost });
      }

      if (projCheck.checked) {
        items.push({ label: 'Рабочий проект ЭОМ / КЖ', cost: RATES.projectCost });
      }

      // Итог совпадает с суммой округлённых строк сметы.
      var total = 0;
      listEl.innerHTML = items
        .map(function (it) {
          var cost = Math.round(it.cost);
          total += cost;
          return (
            '<li class="calc__breakdown-item"><span>' +
            it.label +
            '</span><strong>' +
            formatRub(cost) +
            '</strong></li>'
          );
        })
        .join('');
      totalEl.textContent = formatRub(total);
    }

    modeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setMode(btn.dataset.calcMode);
        recalculate();
      });
    });

    parameters.addEventListener('input', recalculate);
    parameters.addEventListener('change', recalculate);
    parameters.addEventListener('submit', function (e) {
      e.preventDefault();
    });

    sendBtn.addEventListener('click', function () {
      window.toggleRequestModal(true, 'Смета: ' + totalEl.textContent);
    });

    resetBtn.addEventListener('click', function () {
      parameters.reset();
      setMode('electro');
      recalculate();
      window.showSetiToast('Параметры калькулятора сброшены к стандартным.');
    });

    setMode(currentMode);
    recalculate();
  });
})();
