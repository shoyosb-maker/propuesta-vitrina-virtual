/**
 * Galería · ficha de cada línea.
 * Cada botón «Ver la línea» abre el panel con lo que se exhibe en esa línea:
 * visor, ficha técnica y salida a la tienda. Sin dependencias.
 */
(function () {
  'use strict';

  var LINEAS = {
    ganado: {
      num: '01',
      cat: 'Marcas de ganado',
      title: 'Hierros, siglas y marca espejada',
      img: 'assets/img/posters/escena-03.jpg',
      alt: 'Hierro de ganado con la marca espejada',
      lead: 'La pieza que define la casa: el hierro del rancho. En la vitrina se gira en 360° y se ve el relieve y la marca espejada, que es justo lo que una foto del catálogo no muestra.',
      see: [
        'El hierro girando con el relieve y la marca espejada a la vista.',
        'La medida real en la ficha: 2", 2½" y 3".',
        'El botón que lleva a la tienda con la medida ya elegida.'
      ],
      spec: [
        ['Medidas', '2", 2½" y 3"'],
        ['Material', 'Acero forjado'],
        ['Acabados', 'Natural, negro y quemado'],
        ['Ficha', 'Medida, peso y tiempo de forja']
      ],
      wa: 'Hola%2C%20quiero%20hablar%20de%20la%20l%C3%ADnea%20de%20marcas%20de%20ganado%20en%20la%20vitrina%203D'
    },
    equino: {
      num: '02',
      cat: 'Hierros para equino',
      title: 'Tres escalas de hierro',
      img: 'assets/img/posters/escena-04.jpg',
      alt: 'Hierro para equino en tres escalas',
      lead: 'El mismo diseño en tres escalas, con la proporción verificada para que la marca se lea igual en potro que en adulto. En el visor se cambia de escala sin perder el detalle del relieve.',
      see: [
        'Las tres escalas en el mismo visor, comparadas lado a lado.',
        'La proporción de la marca entre 2", 2½" y 3".',
        'La ficha con el peso y el material de cada escala.'
      ],
      spec: [
        ['Escalas', '2", 2½" y 3"'],
        ['Material', 'Acero forjado'],
        ['Acabados', 'Natural y quemado'],
        ['Ficha', 'Proporción y peso por escala']
      ],
      wa: 'Hola%2C%20quiero%20hablar%20de%20la%20l%C3%ADnea%20de%20hierros%20para%20equino%20en%20la%20vitrina%203D'
    },
    cachas: {
      num: '03',
      cat: 'Cachas para pistola',
      title: 'Grabado en relieve sobre madera y resina',
      img: 'assets/img/posters/escena-05.jpg',
      alt: 'Cacha grabada en nogal',
      lead: 'Nogal, cedro, resina y hueso con su veta real. El visor deja acercar el relieve del grabado para que el cliente vea el trabajo y no una textura plana.',
      see: [
        'El relieve del grabado de cerca, con la veta de la madera.',
        'El cambio de nogal a resina sobre la misma pieza.',
        'La ficha con el material y el tipo de grabado.'
      ],
      spec: [
        ['Materiales', 'Nogal, cedro, resina y hueso'],
        ['Grabado', 'Relieve y calado'],
        ['Acabados', 'Mate, satinado y encerado'],
        ['Ficha', 'Material, grabado y ajuste']
      ],
      wa: 'Hola%2C%20quiero%20hablar%20de%20la%20l%C3%ADnea%20de%20cachas%20en%20la%20vitrina%203D'
    },
    hebillas: {
      num: '04',
      cat: 'Hebillas vaqueras',
      title: 'Iniciales, calados y metales',
      img: 'assets/img/posters/escena-06.jpg',
      alt: 'Hebilla vaquera con iniciales en relieve',
      lead: 'Plata pulida, bronce envejecido y acero mate, con la sigla en relieve. El cliente ve cómo cambia la hebilla según el metal y cómo queda montada sobre el cuero.',
      see: [
        'El metal cambiando de plata a bronce y a acero mate.',
        'La sigla en relieve, con el reflejo real del metal.',
        'La hebilla montada sobre el cuero en la galería.'
      ],
      spec: [
        ['Metales', 'Plata, bronce y acero'],
        ['Acabados', 'Pulido, envejecido y mate'],
        ['Detalle', 'Sigla en relieve y calados'],
        ['Ficha', 'Medida, metal y montaje']
      ],
      wa: 'Hola%2C%20quiero%20hablar%20de%20la%20l%C3%ADnea%20de%20hebillas%20en%20la%20vitrina%203D'
    },
    accesorios: {
      num: '05',
      cat: 'Accesorios y detalles',
      title: 'Cuero, metal y madera',
      img: 'assets/img/posters/escena-07.jpg',
      alt: 'Accesorios de cuero, metal y madera',
      lead: 'Cinturones, fundas y piezas de regalo agrupadas por uso. Aquí la vitrina trabaja como catálogo navegable: se filtra por material y acabado, y la ficha va al lado de cada pieza.',
      see: [
        'Los accesorios agrupados por uso, no en una lista plana.',
        'El filtro por material y acabado en un clic.',
        'La ficha de cada pieza con su medida y su material.'
      ],
      spec: [
        ['Materiales', 'Cuero, metal y madera'],
        ['Agrupación', 'Por uso y por set'],
        ['Filtros', 'Material y acabado'],
        ['Ficha', 'Medida, material y uso']
      ],
      wa: 'Hola%2C%20quiero%20hablar%20de%20la%20l%C3%ADnea%20de%20accesorios%20en%20la%20vitrina%203D'
    }
  };

  var sheet = document.getElementById('lineSheet');
  if (!sheet) return;

  var els = {
    img: document.getElementById('lsImg'),
    num: document.getElementById('lsNum'),
    cat: document.getElementById('lsCat'),
    title: document.getElementById('lsTitle'),
    lead: document.getElementById('lsLead'),
    see: document.getElementById('lsSee'),
    spec: document.getElementById('lsSpec'),
    cta: document.getElementById('lsCta'),
    wa: document.getElementById('lsWa'),
    close: sheet.querySelector('button[data-line-close]')
  };

  var triggers = document.querySelectorAll('.gal-cta[data-line]');
  if (!triggers.length) return;

  var lastFocus = null;
  var isOpen = false;

  function items(target, list) {
    target.innerHTML = '';
    for (var i = 0; i < list.length; i++) {
      var li = document.createElement('li');
      li.textContent = list[i];
      target.appendChild(li);
    }
  }

  function rows(target, list) {
    target.innerHTML = '';
    for (var i = 0; i < list.length; i++) {
      var li = document.createElement('li');
      var k = document.createElement('span');
      var v = document.createElement('b');
      k.textContent = list[i][0];
      v.textContent = list[i][1];
      li.appendChild(k);
      li.appendChild(v);
      target.appendChild(li);
    }
  }

  function fill(id) {
    var data = LINEAS[id];
    if (!data) return false;
    els.num.textContent = data.num;
    els.cat.textContent = data.cat;
    els.title.textContent = data.title;
    els.lead.textContent = data.lead;
    els.img.setAttribute('src', data.img);
    els.img.setAttribute('alt', data.alt);
    items(els.see, data.see);
    rows(els.spec, data.spec);
    els.wa.setAttribute('href', 'https://wa.me/573177366474?text=' + data.wa);
    return true;
  }

  function open(id, trigger) {
    if (!fill(id)) return;
    lastFocus = trigger || null;
    isOpen = true;
    sheet.classList.add('is-open');
    sheet.removeAttribute('aria-hidden');
    sheet.querySelector('.line-sheet-card').scrollTop = 0;
    window.setTimeout(function () { els.close.focus(); }, 40);
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    sheet.classList.remove('is-open');
    sheet.setAttribute('aria-hidden', 'true');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  Array.prototype.forEach.call(triggers, function (btn) {
    btn.addEventListener('click', function (event) {
      event.preventDefault();
      open(btn.getAttribute('data-line'), btn);
    });
  });

  Array.prototype.forEach.call(sheet.querySelectorAll('[data-line-close]'), function (node) {
    node.addEventListener('click', close);
  });

  /* con el panel abierto, las flechas no cambian de capítulo */
  document.addEventListener('keydown', function (event) {
    if (!isOpen) return;
    if (event.key === 'Escape' || event.key === 'Esc') {
      event.preventDefault();
      close();
      return;
    }
    event.stopPropagation();
  }, true);

  /* el clic en el fondo cierra; el clic dentro del panel no */
  sheet.addEventListener('click', function (event) {
    if (event.target === sheet || event.target.classList.contains('line-sheet-bg')) close();
  });

  els.cta.addEventListener('click', function () { close(); });
})();
