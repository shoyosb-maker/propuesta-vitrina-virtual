/**
 * Comparador antes/después del capítulo 05.
 * El control de rango mueve la variable --p del bloque; el CSS hace el resto.
 */
(function () {
  'use strict';

  var boxes = document.querySelectorAll('[data-ba]');
  if (!boxes.length) return;

  Array.prototype.forEach.call(boxes, function (box) {
    var range = box.querySelector('.ba-range');
    if (!range) return;

    function apply() {
      box.style.setProperty('--p', range.value + '%');
    }

    range.addEventListener('input', apply);
    apply();
  });
})();
