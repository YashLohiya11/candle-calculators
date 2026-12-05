// Shared helpers for every calculator page.
var CC = (function () {
  var MASS = { g: 1, kg: 1000, oz: 28.349523125, lb: 453.59237 };
  var VOL = { ml: 1, floz: 29.5735295625, l: 1000, cup: 236.5882365 };

  function el(id) { return document.getElementById(id); }

  // Read a number from an input. Returns NaN when empty or invalid.
  function num(id) {
    var node = el(id);
    if (!node) return NaN;
    var v = parseFloat(String(node.value).replace(',', '.'));
    return isFinite(v) ? v : NaN;
  }

  function val(id) { var n = el(id); return n ? n.value : ''; }

  function radio(name) {
    var r = document.querySelector('input[name="' + name + '"]:checked');
    return r ? r.value : '';
  }

  function toG(amount, unit) { return amount * MASS[unit]; }
  function toMl(amount, unit) { return amount * VOL[unit]; }

  function round(n, dp) {
    if (!isFinite(n)) return '–';
    var p = Math.pow(10, dp === undefined ? 1 : dp);
    return (Math.round(n * p) / p).toLocaleString(undefined, { maximumFractionDigits: dp === undefined ? 1 : dp });
  }

  // "1,234 g" in metric or "43.5 oz" in imperial, with the other system as a sub-line.
  function mass(g, system) {
    if (!isFinite(g)) return { main: '–', sub: '' };
    var metric = g >= 1000 ? round(g / 1000, 2) + ' kg' : round(g, 1) + ' g';
    var oz = g / MASS.oz;
    var imperial = oz >= 32 ? round(g / MASS.lb, 2) + ' lb (' + round(oz, 1) + ' oz)' : round(oz, 2) + ' oz';
    return system === 'imperial' ? { main: imperial, sub: metric } : { main: metric, sub: imperial };
  }

  function money(n, cur) {
    if (!isFinite(n)) return '–';
    return (cur || '$') + n.toFixed(2);
  }

  function set(id, text) { var n = el(id); if (n) n.textContent = text; }

  function setMass(id, g, system) {
    var m = mass(g, system);
    set(id, m.main);
    set(id + '-sub', m.sub);
  }

  // Run fn now and whenever any input inside the form changes.
  function bind(formId, fn) {
    var f = el(formId);
    if (!f) return;
    f.addEventListener('input', fn);
    f.addEventListener('change', fn);
    f.addEventListener('submit', function (e) { e.preventDefault(); fn(); });
    fn();
  }

  return { MASS: MASS, VOL: VOL, el: el, num: num, val: val, radio: radio, toG: toG, toMl: toMl,
           round: round, mass: mass, money: money, set: set, setMass: setMass, bind: bind };
})();

document.addEventListener('DOMContentLoaded', function () {
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});
