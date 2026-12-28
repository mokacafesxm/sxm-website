/* SXM Website : les deux formules, le paiement et la date limite. */
/* À CHANGER POUR CHAQUE CLIENT : nom, date limite, lien SumUp. */
window.SXM_OFFRE = {"nom": "La Quintessence", "dossier": "/preview/la-quintessence/", "prix": "450", "abo": "29,99", "fin": "2026-12-29T12:00:00-04:00", "paiement": "https://pay.sumup.com/p/s/XXUPXFH5NY", "whatsapp": "590690693538", "intro": {"etapes": [0, 0.5, 1], "feu": 14, "barre": true, "p": [0.0, 0.0141, 0.0282, 0.0423, 0.0563, 0.0704, 0.0845, 0.0986, 0.1127, 0.1268, 0.1408, 0.1549, 0.169, 0.1831, 0.1972, 0.2113, 0.2254, 0.2394, 0.2535, 0.2676, 0.2817, 0.2958, 0.3099, 0.3239, 0.338, 0.3521, 0.3662, 0.3803, 0.3944, 0.4085, 0.4225, 0.4366, 0.4507, 0.4648, 0.4789, 0.493, 0.507, 0.5211, 0.5352, 0.5493, 0.5634, 0.5775, 0.5915, 0.6056, 0.6197, 0.6338, 0.6479, 0.662, 0.6761, 0.6901, 0.7042, 0.7183, 0.7324, 0.7465, 0.7606, 0.7746, 0.7887, 0.8028, 0.8169, 0.831, 0.8451, 0.8592, 0.8732, 0.8873, 0.9014, 0.9155, 0.9296, 0.9437, 0.9577, 0.9718, 0.9859, 1.0]}};
(function () {
  var O = window.SXM_OFFRE, TZ = 'America/Marigot', fin = new Date(O.fin);
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var f = function (o) { o.timeZone = TZ; return new Intl.DateTimeFormat('fr-FR', o).format(fin); };
  var heure = f({ hour: '2-digit', minute: '2-digit' }).replace(':', ' h ').replace(/ h 00$/, ' h').replace(/^0/, '');
  var jourLong = f({ weekday: 'long', day: 'numeric', month: 'long' }), jour = f({ weekday: 'long' });
  var wa = function (t) { return 'https://wa.me/' + O.whatsapp + '?text=' + encodeURIComponent(t); };
  var expire = function () { return Date.now() >= fin.getTime(); };
  var enGrand = !document.getElementById('zone'); // le site ouvert en grand, sans l'iPhone autour

  var host = document.createElement('div');
  host.id = 'sxm-offre';
  var root = host.attachShadow({ mode: 'open' });
  root.innerHTML = '<style>' +
    ':host{all:initial}*{box-sizing:border-box;margin:0}' +
    '.w{font-family:Inter,system-ui,sans-serif;color:#2E241B;-webkit-font-smoothing:antialiased}' +
    'button,a{font:inherit;color:inherit;-webkit-tap-highlight-color:transparent}' +
    ':focus-visible{outline:3px solid #D98B6A;outline-offset:2px}' +
    '.bar p{flex:0 1 420px;font-size:13px;line-height:1.35;min-width:0}.bar b{display:block;font-size:15px;font-weight:700}' +
    '.go{flex:none;display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;border:0;border-radius:99px;background:#A44E32;color:#fff;font-weight:700;font-size:16px;text-decoration:none;cursor:pointer}' +
    '.go:hover{background:#8E4229}' +
    '.fond{position:fixed;inset:0;z-index:2147483001;background:rgba(20,14,9,.6);display:flex;align-items:flex-end;justify-content:center;opacity:0;visibility:hidden;transition:opacity .25s,visibility .25s}' +
    '.fond.on{opacity:1;visibility:visible}' +
    '.f{width:100%;max-width:480px;max-height:92vh;max-height:92dvh;overflow-y:auto;overscroll-behavior:contain;background:#F4EEE4;border-radius:24px 24px 0 0;padding:22px 22px calc(22px + env(safe-area-inset-bottom));transform:translateY(30px);transition:transform .3s cubic-bezier(.2,.7,.2,1)}' +
    '.on .f{transform:none}@media(min-width:640px){.fond{align-items:center}.f{border-radius:24px;padding:30px}}' +
    '.h{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}' +
    'h2{font-family:Montserrat,Inter,sans-serif;font-weight:800;font-size:24px;line-height:1.15;letter-spacing:-.02em}' +
    '.x{flex:none;width:44px;height:44px;margin:-8px -10px 0 0;border:0;background:none;font-size:26px;line-height:1;cursor:pointer}' +
    '.prix{font-family:Montserrat,Inter,sans-serif;font-weight:900;font-size:52px;letter-spacing:-.04em;line-height:1;margin-top:14px;color:#A44E32}' +
    '.prix small{font:500 14px Inter,system-ui,sans-serif;letter-spacing:0;color:#6B5B4C;margin-left:8px}' +
    'h3{font-size:14px;font-weight:700;margin:20px 0 6px}ul{list-style:none;padding:0}' +
    '.bar{position:fixed;z-index:2147483000;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center;gap:10px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:#F4EEE4;border-top:1px solid rgba(46,36,27,.15)}.bar .go{flex:1;max-width:320px}.bar a.r{display:flex;align-items:center;min-height:48px;padding:0 8px;font-size:15px;font-weight:600;text-decoration:underline;text-underline-offset:3px}' +
    '.c{display:block;position:relative;margin-top:12px;padding:16px;border:2px solid rgba(46,36,27,.2);border-radius:18px;cursor:pointer;background:#FBF8F2}.c.top{border-color:#D98B6A}.c.on{border-color:#A44E32;box-shadow:0 0 0 2px #A44E32}' +
    '.c input{position:absolute;right:16px;top:16px;width:24px;height:24px;margin:0;accent-color:#A44E32}.c .n1{display:block;font-size:17px;font-weight:700;line-height:1.25;padding-right:36px}.c .p1{display:block;font-size:15px;line-height:1.4;margin-top:4px}.c .p1 b{color:#A44E32}' +
    '.rec{display:inline-block;margin-bottom:8px;padding:4px 10px;border-radius:99px;background:#A44E32;color:#fff;font-size:13px;font-weight:700}.c ul{margin-top:8px}.c li.non:before{content:"–";color:#6B5B4C}' +
    'li,.t{font-size:15px;line-height:1.45}li{padding:4px 0 4px 24px;position:relative}li:before{content:"✓";position:absolute;left:0;color:#A44E32;font-weight:700}' +
    '.ok{display:flex;gap:12px;align-items:flex-start;margin:0 0 12px;padding:12px;border:1.5px solid rgba(46,36,27,.25);border-radius:14px;font-size:14px;line-height:1.4;cursor:pointer}' +
    '.ok input{flex:none;width:22px;height:22px;margin:0;accent-color:#A44E32}.ok.err{border-color:#B3261E}' +
    '.e{color:#B3261E;font-size:14px;font-weight:600;margin:-4px 0 12px}.e:empty{display:none}' +
    '.f .go{width:100%;min-height:54px}.wa{display:flex;align-items:center;justify-content:center;min-height:48px;margin-top:6px;font-size:15px;font-weight:600;text-decoration:underline;text-underline-offset:3px}' +
    '.pied{position:sticky;bottom:calc(-22px - env(safe-area-inset-bottom));margin:16px -22px 0;padding:12px 22px;background:#F4EEE4;border-top:1px solid rgba(46,36,27,.15)}.f{scroll-padding-bottom:170px}@media(min-width:640px){.pied{bottom:-30px;margin:16px -30px 0;padding:14px 30px}}' +
    '.n{font-size:13px;line-height:1.4;color:#6B5B4C;text-align:center;margin-top:6px}' +
    '.exp{position:fixed;inset:0;z-index:2147483002;background:#F4EEE4;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:28px;gap:14px}.exp p{max-width:340px;font-size:16px;line-height:1.5}' +
    '[hidden]{display:none!important}@media(prefers-reduced-motion:reduce){.fond,.f{transition:none}}' +
    '</style><div class="w">' +
    (enGrand ? '<div class="bar"><a class="r" href="' + esc(O.dossier) + 'frame.html">Retour</a><button class="go" id="o">Je le veux</button></div>' : '') +
    '<div class="fond" id="fond"><div class="f" role="dialog" aria-modal="true" aria-labelledby="ti">' +
    '<div class="h"><h2 id="ti">Ton site est prêt</h2><button class="x" id="x" aria-label="Fermer">×</button></div>' +
    '<div id="e1">' +
    '<div class="prix">' + esc(O.prix) + ' €<small>pour le site, une seule fois</small></div>' +
    '<h3>Et après, tu préfères quoi ?</h3>' +
    '<label class="c top"><span class="rec">Recommandé</span><input type="radio" name="f" value="abo"><span class="n1">On s’occupe de tout</span><span class="p1">' + esc(O.prix) + ' € puis <b>' + esc(O.abo) + ' € par mois</b></span>' +
    '<ul><li>Modifications illimitées : carte, événements, horaires, téléphone, adresse</li><li>Nom de domaine et hébergement compris</li><li>Rien d’autre à payer, rien à gérer</li></ul></label>' +
    '<label class="c"><input type="radio" name="f" value="seul"><span class="n1">Je gère mon site tout seul</span><span class="p1">' + esc(O.prix) + ' €, sans abonnement</span>' +
    '<ul><li>On t’accompagne pour prendre ton nom de domaine</li><li class="non">Nom de domaine et hébergement à ta charge</li><li class="non">Pas de modifications possibles par la suite</li></ul></label>' +
    '<p class="t" style="margin-top:16px" id="delai">En ligne en 48 h.</p>' +
    '<div class="pied"><p class="e" id="e" role="alert" style="margin:0 0 10px"></p><a class="go" id="p" target="_blank" rel="noopener" href="' + esc(O.paiement) + '">Payer ' + esc(O.prix) + ' €</a></div>' +
    '<a class="wa" target="_blank" rel="noopener" href="' + wa('Hello ! J’ai une question sur le site pour ' + O.nom + '.') + '">Une question ? Écris-moi sur WhatsApp</a>' +
    '<p class="n">Paiement sécurisé par SumUp. Offre valable jusqu’au ' + esc(jourLong) + ', ' + heure + '.<br>SXM Website</p></div>' +
    '<div id="e2" hidden><p class="t" style="margin:14px 0 6px">Une fois le paiement fait sur SumUp, envoie-moi ton choix. C’est ce qui lance la mise en ligne.</p><p class="t" style="font-weight:700;margin-bottom:18px" id="choix"></p>' +
    '<a class="go" id="ok" target="_blank" rel="noopener">C’est payé, j’envoie mon choix</a><button class="wa" id="ret" style="width:100%;border:0;background:none;cursor:pointer">Revenir aux formules</button></div>' +
    '</div></div>' +
    '<div class="exp" id="exp" hidden><h2>Cette proposition a expiré</h2><p>Le site pour ' + esc(O.nom) + ' n’est plus réservé. S’il te plaît toujours, écris-moi.</p><a class="go" target="_blank" rel="noopener" href="' + wa('Hello ! Le site pour ' + O.nom + ' est-il encore disponible ?') + '">Écrire sur WhatsApp</a></div></div>';

  var $ = function (i) { return root.getElementById(i); }, fond = $('fond'), bouton;
  var choisi = function () { var r = root.querySelector('input[name=f]:checked'); return r && r.value; };
  function etape(n) { $('e1').hidden = n !== 1; $('e2').hidden = n !== 2; fond.firstChild.scrollTop = 0; }
  function ouvrir(e) { bouton = e && e.currentTarget; if (verifier()) return; etape(1); fond.classList.add('on'); document.documentElement.style.overflow = 'hidden'; $('x').focus({ preventScroll: true }); }
  function fermer() { fond.classList.remove('on'); document.documentElement.style.overflow = ''; if (bouton) bouton.focus({ preventScroll: true }); }
  function verifier() { if (!expire()) return false; fond.classList.remove('on'); $('exp').hidden = false; document.documentElement.style.overflow = 'hidden'; return true; }
  if ($('o')) $('o').onclick = ouvrir;
  document.querySelectorAll('[data-veux]').forEach(function (b) { b.onclick = ouvrir; });
  document.querySelectorAll('[data-fin]').forEach(function (e) { e.textContent = jour + ' ' + heure; });
  document.querySelectorAll('[data-nom]').forEach(function (e) { e.textContent = O.nom; });
  $('x').onclick = fermer; $('ret').onclick = function () { etape(1); };
  fond.onclick = function (e) { if (e.target === fond) fermer(); };
  root.querySelectorAll('input[name=f]').forEach(function (r) {
    r.onchange = function () {
      $('e').textContent = '';
      root.querySelectorAll('.c').forEach(function (c) { c.classList.toggle('on', c.contains(r)); });
      $('delai').textContent = r.value === 'abo' ? 'En ligne 48 h après ton paiement.' : 'En ligne 48 h après ton paiement et l’achat de ton nom de domaine.';
    };
  });
  $('p').onclick = function (e) {
    if (verifier()) { e.preventDefault(); return; }
    var c = choisi();
    if (!c) { e.preventDefault(); $('e').textContent = 'Choisis d’abord une des deux formules.'; return; }
    var txt = c === 'abo' ? 'On s’occupe de tout, ' + O.abo + ' € par mois' : 'Je gère mon site tout seul, sans abonnement';
    $('choix').textContent = 'Ton choix : ' + txt + '.';
    $('ok').href = wa('Hello ! J’ai payé les ' + O.prix + ' € pour le site ' + O.nom + '. Mon choix : ' + txt + '.');
    setTimeout(function () { etape(2); }, 400);
  };
  // Les gestes faits ici ne doivent pas piloter l'intro du site dessous
  ['touchstart', 'touchmove', 'touchend', 'touchcancel', 'wheel', 'keydown', 'click'].forEach(function (t) {
    host.addEventListener(t, function (e) {
      if (t === 'keydown' && fond.classList.contains('on')) {
        if (e.key === 'Escape') fermer();
        if (e.key === 'Tab') {
          var l = [].filter.call(fond.querySelectorAll('button,a,input'), function (x) { return x.offsetParent; }), a = root.activeElement;
          if (e.shiftKey && a === l[0]) { e.preventDefault(); l[l.length - 1].focus(); }
          else if (!e.shiftKey && a === l[l.length - 1]) { e.preventDefault(); l[0].focus(); }
        }
      }
      e.stopPropagation();
    }, { passive: t !== 'keydown' });
  });
  document.body.appendChild(host);
  if (enGrand) {
    var mesure = function () { var h = root.querySelector('.bar').offsetHeight; document.documentElement.style.setProperty('--sxm-bar', h + 'px'); document.body.style.paddingBottom = h + 'px'; };
    mesure(); addEventListener('resize', mesure);
  }
  verifier(); setInterval(verifier, 20000);
  document.addEventListener('visibilitychange', verifier);
})();
