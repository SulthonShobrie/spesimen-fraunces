/* Fraunces specimen: two axes, two controls.
   The weight slider writes --berat on <html>, so every heading on the page
   follows it. The optical size is driven by the act's own scroll progress.
   Both values are walked toward their target, never snapped: a wheel notch and
   a slider pixel are both inputs, not the result. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var MIN = 9, MAX = 144;
  /* Weight is direct manipulation and should feel attached to the hand;
     the scrubbed opsz is a reaction to scrolling, so it trails a little. */
  var W_EASE = reduce.matches ? 1 : 0.22;
  var O_EASE = reduce.matches ? 1 : 0.12;

  /* ---- weight: one slider, whole page ---------------------------------- */
  var range = document.getElementById('berat');
  var read = document.getElementById('berat-out');
  var wTarget = 400, wShown = 400, wPaint = null;

  function setWeight(v) {
    wTarget = Math.max(100, Math.min(900, v));
    if (read && Math.round(wTarget) !== wShown) {
      wShown = Math.round(wTarget);
      read.textContent = wShown;
    }
  }
  if (range) {
    setWeight(+range.value || 400);
    wPaint = wTarget.toFixed(1);
    root.style.setProperty('--berat', wPaint);
    range.addEventListener('input', function () { setWeight(+range.value); });
  }

  /* ---- optical size: the peak act, scrubbed by scroll ------------------- */
  var stage = document.querySelector('.axis__stage');
  var out = document.getElementById('opsz-out');
  var oTarget = MIN, oShown = MIN, oPaint = null;

  function paintOpsz(v) {
    var value = v.toFixed(2);
    if (value === oPaint) return;
    oPaint = value;
    stage.style.setProperty('--opsz', value);
    var n = Math.round(v);
    if (n !== oShown) {
      oShown = n;
      if (out) out.textContent = n;
    }
  }

  function progress() {
    return parseFloat(getComputedStyle(stage.parentElement).getPropertyValue('--sc-p')) || 0;
  }

  if (stage) {
    if (reduce.matches) {
      paintOpsz(MAX);
    } else {
      paintOpsz(MIN);
    }
  }

  function frame() {
    if (range) {
      if (W_EASE === 1) {
        wPaint = wTarget.toFixed(1);
      } else {
        wPaint = (wTarget + (Number(wPaint) - wTarget) * (1 - W_EASE)).toFixed(1);
        if (Math.abs(wTarget - Number(wPaint)) < 0.4) wPaint = wTarget.toFixed(1);
      }
      if (wPaint !== root.style.getPropertyValue('--berat')) {
        root.style.setProperty('--berat', wPaint);
      }
    }
    if (stage && !reduce.matches) {
      oTarget = MIN + progress() * (MAX - MIN);
      var oPaintNext = Number(oPaint) + (oTarget - Number(oPaint)) * O_EASE;
      if (Math.abs(oTarget - oPaintNext) < 0.05) oPaintNext = oTarget;
      paintOpsz(oPaintNext);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---- the bar and the tool follow the paper they sit on ---------------- */
  var close = document.getElementById('selesai');
  var bar = document.querySelector('.bar');
  var beban = document.querySelector('.beban');

  if (close && bar && beban) {
    var sync = function () {
      var top = close.getBoundingClientRect().top;
      var dark = top < 48;
      bar.classList.toggle('bar--dark', dark);
      beban.hidden = top < innerHeight * 0.72;
    };
    addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync);
    sync();
  }
})();
