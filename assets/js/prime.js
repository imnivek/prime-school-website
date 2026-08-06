/* ==========================================================================
   PRIME SCHOOL 官方網站 全站互動腳本
   原生 JavaScript，無外部相依。所有樣式狀態使用 CSS 中已靜態定義的類別，
   不在執行期拼接樣式字串，避免動態類名無法生效的問題。
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- 1. 捲動時的 Header 背景 ----------------------------------------- */
  function initHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    var ticking = false;
    function update() {
      header.classList.toggle('scrolled', window.scrollY > 40);
      ticking = false;
    }
    update();
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
  }

  /* --- 2. 行動版導覽選單 ----------------------------------------------- */
  function initMobileNav() {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('main-nav');
    if (!toggle || !nav) return;

    var mq = window.matchMedia('(max-width: 900px)');

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        nav.removeAttribute('hidden');
      } else {
        nav.setAttribute('hidden', '');
      }
    }

    function syncToViewport() {
      if (mq.matches) {
        setOpen(false);
      } else {
        nav.removeAttribute('hidden');
        toggle.setAttribute('aria-expanded', 'false');
      }
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && mq.matches) setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    if (mq.addEventListener) {
      mq.addEventListener('change', syncToViewport);
    } else if (mq.addListener) {
      mq.addListener(syncToViewport);
    }
    syncToViewport();
  }

  /* --- 3. 通用分頁切換器（含鍵盤方向鍵與 ARIA） ------------------------ */
  function initTabs() {
    var groups = document.querySelectorAll('[data-tabs]');
    Array.prototype.forEach.call(groups, function (group) {
      var buttons = group.querySelectorAll('[data-tab-target]');
      if (!buttons.length) return;

      function activate(btn, focus) {
        Array.prototype.forEach.call(buttons, function (b) {
          var isTarget = b === btn;
          var activeClass = b.getAttribute('data-active-class') || 'is-active-cyan';
          b.classList.toggle(activeClass, isTarget);
          b.setAttribute('aria-selected', isTarget ? 'true' : 'false');
          b.setAttribute('tabindex', isTarget ? '0' : '-1');

          var panel = document.getElementById(b.getAttribute('data-tab-target'));
          if (panel) {
            if (isTarget) {
              panel.removeAttribute('hidden');
            } else {
              panel.setAttribute('hidden', '');
            }
          }
        });
        if (focus) btn.focus();
      }

      Array.prototype.forEach.call(buttons, function (btn, i) {
        btn.addEventListener('click', function () { activate(btn, false); });
        btn.addEventListener('keydown', function (e) {
          var next = null;
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
          if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i - 1 + buttons.length) % buttons.length];
          if (e.key === 'Home') next = buttons[0];
          if (e.key === 'End') next = buttons[buttons.length - 1];
          if (next) { e.preventDefault(); activate(next, true); }
        });
      });

      // 以標記中已設定 aria-selected="true" 的按鈕為初始狀態，否則取第一個
      var initial = group.querySelector('[data-tab-target][aria-selected="true"]') || buttons[0];
      activate(initial, false);
    });
  }

  /* --- 4. 數據滾動計數（進入視窗才觸發） ------------------------------- */
  function initCounters() {
    var nodes = document.querySelectorAll('[data-count-to]');
    if (!nodes.length) return;

    function run(el) {
      var target = parseFloat(el.getAttribute('data-count-to'));
      var decimals = parseInt(el.getAttribute('data-count-decimals') || '0', 10);
      var prefix = el.getAttribute('data-count-prefix') || '';
      var suffix = el.getAttribute('data-count-suffix') || '';

      if (reduceMotion || isNaN(target)) {
        el.textContent = prefix + target.toFixed(decimals) + suffix;
        return;
      }

      var duration = 1400;
      var start = null;
      function step(ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + (target * eased).toFixed(decimals) + suffix;
        if (p < 1) window.requestAnimationFrame(step);
      }
      window.requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(nodes, run);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          run(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    Array.prototype.forEach.call(nodes, function (n) { io.observe(n); });
  }

  /* --- 5. 區塊進場動畫 -------------------------------------------------- */
  function initReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(nodes, function (n) { n.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    Array.prototype.forEach.call(nodes, function (n) { io.observe(n); });
  }

  /* --- 6. 校園平面圖分區切換 ------------------------------------------- */
  function initFloorplan() {
    var blocks = document.querySelectorAll('.zone-block');
    if (!blocks.length) return;
    Array.prototype.forEach.call(blocks, function (block) {
      block.addEventListener('click', function () {
        Array.prototype.forEach.call(blocks, function (b) {
          b.classList.toggle('active', b === block);
          b.setAttribute('aria-selected', b === block ? 'true' : 'false');
          var panel = document.getElementById(b.getAttribute('data-tab-target'));
          if (panel) {
            if (b === block) { panel.removeAttribute('hidden'); } else { panel.setAttribute('hidden', ''); }
          }
        });
      });
    });
  }

  /* --- 7. 預約表單 ------------------------------------------------------
     目前為前端示範版：驗證通過後導向感謝頁，並以 sessionStorage 傳遞摘要。
     正式上線前必須改接後端 API 或表單服務，否則名單不會被儲存。
     ------------------------------------------------------------------- */
  function initBookingForm() {
    var form = document.getElementById('booking-form');
    if (!form) return;
    var status = document.getElementById('form-status');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      // 蜜罐欄位：正常使用者不會填寫
      var honeypot = form.querySelector('[name="company"]');
      if (honeypot && honeypot.value) return;

      var data = new FormData(form);
      try {
        window.sessionStorage.setItem('prime_booking', JSON.stringify({
          parent: data.get('parent_name') || '',
          student: data.get('student_name') || '',
          phase: data.get('phase') || '',
          track: data.get('track') || ''
        }));
      } catch (err) { /* 隱私模式下 sessionStorage 可能不可用，忽略即可 */ }

      if (status) {
        status.className = 'form-status ok';
        status.textContent = '預約資料已通過檢核，正在前往確認頁面。';
        status.removeAttribute('hidden');
      }

      window.setTimeout(function () { window.location.href = 'thanks.html'; }, 600);
    });
  }

  /* --- 8. 感謝頁摘要 ---------------------------------------------------- */
  function initThanksSummary() {
    var box = document.getElementById('booking-summary');
    if (!box) return;
    var raw = null;
    try { raw = window.sessionStorage.getItem('prime_booking'); } catch (err) { raw = null; }
    if (!raw) return;
    try {
      var d = JSON.parse(raw);
      var rows = [
        ['家長姓名', d.parent],
        ['學生姓名', d.student],
        ['對接階段', d.phase],
        ['首選軌道', d.track]
      ].filter(function (r) { return r[1]; });
      if (!rows.length) return;
      var html = '<h3>您送出的預約摘要</h3><ul class="unlock-list">';
      rows.forEach(function (r) {
        html += '<li><strong>' + r[0] + '</strong>：' + String(r[1]).replace(/[<>&]/g, '') + '</li>';
      });
      html += '</ul>';
      box.innerHTML = html;
      box.removeAttribute('hidden');
    } catch (err) { /* 解析失敗就不顯示摘要 */ }
  }

  /* --- 8.5 圖片位：圖檔不存在時移除 img，露出佔位說明 ------------------- */
  function initMedia() {
    var imgs = document.querySelectorAll('.media-img, .hero-bg');
    Array.prototype.forEach.call(imgs, function (img) {
      function drop() {
        if (img.parentNode) img.parentNode.removeChild(img);
      }
      // 已經載入失敗（naturalWidth 為 0 且已完成）就直接移除
      if (img.complete && img.naturalWidth === 0) {
        drop();
        return;
      }
      img.addEventListener('error', drop);
    });
  }

  /* --- 9. 年份 ---------------------------------------------------------- */
  function initYear() {
    var nodes = document.querySelectorAll('[data-year]');
    var y = new Date().getFullYear();
    Array.prototype.forEach.call(nodes, function (n) { n.textContent = y; });
  }

  function init() {
    initHeader();
    initMobileNav();
    initTabs();
    initCounters();
    initReveal();
    initFloorplan();
    initBookingForm();
    initThanksSummary();
    initMedia();
    initYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
