/* Fraunces specimen: two axes, two controls.
   The weight slider writes --berat on <html>, so every heading on the page
   follows it. The optical size is driven by the act's own scroll progress. */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---- weight: one slider, whole page ---------------------------------- */
  var range = document.getElementById('berat');
  var read = document.getElementById('berat-out');

  function setWeight(v) {
    var w = Math.max(100, Math.min(900, Math.round(v)));
    root.style.setProperty('--berat', w);
    if (read) read.textContent = w;
    if (range && +range.value !== w) range.value = w;
  }
  if (range) {
    setWeight(+range.value || 400);
    range.addEventListener('input', function () { setWeight(+range.value); });
  }

  /* ---- optical size: the peak act, scrubbed by scroll ------------------- */
  var stage = document.querySelector('.axis__stage');
  var out = document.getElementById('opsz-out');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var MIN = 9, MAX = 144;
  var shown = MIN;

  function paint(v) {
    var n = Math.round(v);
    if (n === shown) return;
    shown = n;
    stage.style.setProperty('--opsz', n);
    if (out) out.textContent = n;
  }

  function frame() {
    if (!stage) return;
    var p = parseFloat(getComputedStyle(stage.parentElement).getPropertyValue('--sc-p')) || 0;
    paint(MIN + p * (MAX - MIN));
    requestAnimationFrame(frame);
  }

  if (stage) {
    stage.style.setProperty('--opsz', MIN);
    if (reduce.matches) {
      paint(MAX);
      if (out) out.textContent = MAX;
    } else {
      requestAnimationFrame(frame);
    }
  }

  /* ---- the bar and the tool follow the paper they sit on ---------------- */
  var close = document.getElementById('selesai');
  var bar = document.querySelector('.bar');
  var beban = document.querySelector('.beban');

  if (close && bar && beban) {
    var sync = function () {
      var top = close.getBoundingClientRect().top;
      bar.classList.toggle('bar--dark', top < 48);
      beban.hidden = top < innerHeight * 0.72;
    };
    addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync);
    sync();
  }
})();
