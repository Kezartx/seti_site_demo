/* ==========================================================================
   ФАЙЛ: js/common.js
   НАЗНАЧЕНИЕ: Общая логика для всех страниц сайта «СЕТИ»
   - Мобильное меню (.header__nav--open)
   - Модальное окно обратного звонка (.modal)
   - Проверка демонстрационных форм
   - Уведомления (.toast--visible)
   ========================================================================== */

(function () {
  'use strict';

  var toastTimer;

  /**
   * Показывает всплывающее уведомление в правом нижнем углу
   * @param {string} message - Текст уведомления
   */
  window.showSetiToast = function (message) {
    var toast = document.getElementById('seti-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('toast--visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('toast--visible');
    }, 4000);
  };

  /**
   * Открывает или закрывает модальное окно быстрой заявки
   * @param {boolean} isOpen - true для открытия, false для закрытия
   * @param {string} [presetTopic] - Предзаполненная тема обращения
   */
  window.toggleRequestModal = function (isOpen, presetTopic) {
    var modal = document.getElementById('request-modal');
    if (!modal) return;
    if (isOpen) {
      var topicInput = document.getElementById('modal-topic');
      if (topicInput) {
        topicInput.value = presetTopic || topicInput.defaultValue;
      }
      if (!modal.open) modal.showModal();
    } else if (modal.open) {
      modal.close();
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    var burgerBtn = document.getElementById('header-burger');
    var headerNav = document.getElementById('header-nav');
    if (burgerBtn && headerNav) {
      function setMenuOpen(isOpen) {
        headerNav.classList.toggle('header__nav--open', isOpen);
        burgerBtn.setAttribute('aria-expanded', String(isOpen));
      }

      burgerBtn.addEventListener('click', function () {
        setMenuOpen(burgerBtn.getAttribute('aria-expanded') === 'false');
      });
      document.addEventListener('click', function (e) {
        if (!e.target.closest('.header') || e.target.closest('.header__link, [data-open-modal]')) {
          setMenuOpen(false);
        }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !e.defaultPrevented && headerNav.classList.contains('header__nav--open')) {
          setMenuOpen(false);
          burgerBtn.focus();
        }
      });
      window.addEventListener('resize', function () {
        if (headerNav.classList.contains('header__nav--open') && !burgerBtn.getClientRects().length) {
          setMenuOpen(false);
        }
      });
      window.addEventListener('hashchange', function () {
        setMenuOpen(false);
      });
    }

    var openModalBtns = document.querySelectorAll('[data-open-modal]');
    openModalBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var topic = btn.getAttribute('data-open-modal') || 'Консультация инженера';
        window.toggleRequestModal(true, topic);
      });
    });

    var closeModalBtn = document.getElementById('modal-close');
    var modal = document.getElementById('request-modal');
    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', function () {
        window.toggleRequestModal(false);
      });
    }
    if (modal) {
      var startedOnBackdrop = false;
      modal.addEventListener('pointerdown', function (e) {
        startedOnBackdrop = e.target === modal;
      });
      modal.addEventListener('click', function (e) {
        if (startedOnBackdrop && e.target === modal) {
          window.toggleRequestModal(false);
        }
      });
    }

    document.querySelectorAll('[data-demo-request]').forEach(function (form) {
      var nameInput = form.querySelector('[data-request-name]');
      var phoneInput = form.querySelector('input[type="tel"]');
      var status = form.querySelector('[role="status"]');

      form.addEventListener('input', function (e) {
        if (e.target === nameInput || e.target === phoneInput) {
          e.target.setCustomValidity('');
        }
        if (status) status.textContent = '';
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var phone = phoneInput.value.trim();
        var digitCount = phone.replace(/\D/g, '').length;
        var validPhone = /^\+?[\d\s().-]+$/.test(phone) && digitCount >= 7 && digitCount <= 15;
        nameInput.setCustomValidity(nameInput.value.trim() ? '' : 'Укажите имя или название организации.');
        phoneInput.setCustomValidity(validPhone ? '' : 'Укажите номер телефона из 7–15 цифр.');
        if (!form.reportValidity()) return;

        var message = 'Демо-форма заполнена. Данные не отправлены.';
        if (status) {
          status.textContent = message;
        } else {
          window.toggleRequestModal(false);
          form.reset();
          window.showSetiToast(message);
        }
      });
    });
  });
})();
