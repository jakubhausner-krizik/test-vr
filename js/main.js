/*
 * Komponenty JavaScript kvizu ve VR.
 * Udalosti: tlacitko -> scena "kviz-akce", rizeni -> "kviz-stav" a "kviz-skore".
 */

// Banka otazek: 4 kategorie, v kazde 3 otazky.
var KVIZ_OTAZKY = {
  zaklad: [
    { o: 'Jaky je rozdil mezi let a const?', a: 'const nejde znovu priradit, let ano.' },
    { o: 'Co vrati typeof null?', a: '"object" (znama historicka chyba jazyka).' },
    { o: 'Jaky je rozdil mezi == a ===?', a: '== porovnava s pretypovanim, === porovnava i typ.' }
  ],
  async: [
    { o: 'Co je Promise?', a: 'Objekt predstavujici budouci vysledek asynchronni operace.' },
    { o: 'Co dela klicove slovo await?', a: 'Pocka na splneni Promise uvnitr async funkce.' },
    { o: 'Co dela Promise.all?', a: 'Pocka na vsechny Promise, pri jedne chybe se zamitne.' }
  ],
  loop: [
    { o: 'Co je event loop?', a: 'Smycka, ktera bere ulohy z front a spousti je v zasobniku.' },
    { o: 'Co se spusti driv: Promise.then nebo setTimeout 0?', a: 'Promise.then (mikroulohy maji prednost).' },
    { o: 'Je JavaScript jednovlaknovy?', a: 'Ano, kod bezi v jednom vlakne, async resi event loop.' }
  ],
  chovani: [
    { o: 'Co vypise 0.1 + 0.2 === 0.3?', a: 'false, kvuli nepresnosti desetinnych cisel.' },
    { o: 'Co je hoisting?', a: 'Deklarace se presunou nahoru sveho scope (var, function).' },
    { o: 'Na co ukazuje this v sipkove funkci?', a: 'Prevezme this z okolniho scope.' }
  ]
};

// Tlacitko: po doteku/kliknuti vysle na scene udalost "kviz-akce".
AFRAME.registerComponent('kviz-tlacitko', {
  schema: {
    akce: { default: '' },        // zaklad | async | loop | chovani | ukaz | spravne | spatne
    udalost: { default: 'click' } // dotyk u tlacitek na stole, click u tlacitek na displeji
  },
  init: function () {
    var el = this.el;
    var data = this.data;
    el.addEventListener(data.udalost, function () {
      el.sceneEl.emit('kviz-akce', { akce: data.akce });
    });
  }
});

// Rizeni kvizu: faze (cekani -> otazka -> odpoved), vyber otazky, skore.
AFRAME.registerComponent('kviz-rizeni', {
  init: function () {
    var self = this;
    this.faze = 'cekani';
    this.otazka = null;
    this.spravne = 0;
    this.spatne = 0;
    this.el.sceneEl.addEventListener('kviz-akce', function (evt) {
      self.zpracuj(evt.detail.akce);
    });
  },
  zpracuj: function (akce) {
    var scena = this.el.sceneEl;
    if (KVIZ_OTAZKY[akce] && this.faze === 'cekani') {
      var seznam = KVIZ_OTAZKY[akce];
      this.otazka = seznam[Math.floor(Math.random() * seznam.length)];
      this.faze = 'otazka';
      scena.emit('kviz-stav', { faze: 'otazka', text: this.otazka.o });
    } else if (akce === 'ukaz' && this.faze === 'otazka') {
      this.faze = 'odpoved';
      scena.emit('kviz-stav', { faze: 'odpoved', text: this.otazka.o + '\n\nOdpoved: ' + this.otazka.a });
    } else if ((akce === 'spravne' || akce === 'spatne') && this.faze === 'odpoved') {
      if (akce === 'spravne') { this.spravne++; } else { this.spatne++; }
      this.faze = 'cekani';
      scena.emit('kviz-skore', { spravne: this.spravne, spatne: this.spatne });
      scena.emit('kviz-stav', { faze: 'cekani', text: '' });
    }
  }
});

// Displej: zobrazuje tabuli a podle faze i jeji tlacitka, vypisuje text.
AFRAME.registerComponent('kviz-displej', {
  init: function () {
    var el = this.el;
    el.sceneEl.addEventListener('kviz-stav', function (evt) {
      var faze = evt.detail.faze;
      el.setAttribute('visible', faze !== 'cekani');
      el.querySelector('[data-text]').setAttribute('value', evt.detail.text);
      el.querySelector('[data-ukaz]').setAttribute('visible', faze === 'otazka');
      el.querySelector('[data-spravne]').setAttribute('visible', faze === 'odpoved');
      el.querySelector('[data-spatne]').setAttribute('visible', faze === 'odpoved');
    });
  }
});

// Pocitadlo na stole: prepise text podle skore.
AFRAME.registerComponent('kviz-pocitadlo', {
  init: function () {
    var el = this.el;
    el.sceneEl.addEventListener('kviz-skore', function (evt) {
      el.setAttribute('value', 'Spravne: ' + evt.detail.spravne + ' | Spatne: ' + evt.detail.spatne);
    });
  }
});
