/* Dushi Papiamentu: herkent typfouten in e-mailadressen. Gebruikt door het aanmeldformulier op de homepage. */
(function () {
  /* Typfouten in e-mailadressen herkennen (bijv. gmial.com, hotmail.con, daniahotmail.com) */
  var DOMS = ['gmail.com','hotmail.com','hotmail.nl','outlook.com','outlook.nl','live.nl','live.com','icloud.com','yahoo.com','me.com','msn.com','ziggo.nl','kpnmail.nl','home.nl','planet.nl','xs4all.nl','telfort.nl','protonmail.com','proton.me','googlemail.com','hotmail.be','live.be','outlook.be','telenet.be','skynet.be','gmx.de','gmx.net','web.de','hotmail.fr','hotmail.co.uk','yahoo.co.uk','aol.com'];
  function afstand(a, b) {
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (j = 0; j <= b.length; j++) { d[0][j] = j; }
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) d[i][j] = Math.min(d[i][j], d[i-2][j-2] + 1);
    }
    return d[a.length][b.length];
  }
  function mailCheck(email) {
    var at = email.lastIndexOf('@'); if (at < 1) return null;
    var lok = email.slice(0, at), dom = email.slice(at + 1).toLowerCase();
    if (DOMS.indexOf(dom) > -1) return null;
    var t = dom.replace(/\.(con|cmo|ocm|vom|von|xom|cpm|coom|co)$/, '.com').replace(/\.(nll|nk|bl|ml)$/, '.nl');
    if (t !== dom && DOMS.indexOf(t) > -1) return { fix: lok + '@' + t };
    var best = null, bd = 9;
    var naam = t.split('.')[0], tld = t.slice(naam.length);
    if (/^(gmail|icloud|googlemail)$/.test(naam) && tld !== '.com') return { fix: lok + '@' + naam + '.com' };
    for (var i = 0; i < DOMS.length; i++) {
      var dn = DOMS[i].split('.')[0];
      if (dn === naam && /^\.[a-z]{2,3}(\.[a-z]{2})?$/.test(tld)) continue; /* andere landextensie, bv. hotmail.be */
      var x = afstand(t, DOMS[i]); if (x < bd) { bd = x; best = DOMS[i]; }
    }
    if (best && bd > 0 && bd <= (t.length > 9 ? 2 : 1) && t.length > 5) return { fix: lok + '@' + best };
    if (t !== dom) return { fix: lok + '@' + t };
    for (var k = 0; k < DOMS.length; k++) {
      var g = DOMS[k];
      if (dom.length > g.length && dom.slice(-g.length) === g && dom.charAt(dom.length - g.length - 1) !== '.') return { warn: g };
    }
    return null;
  }
  window.dpMailCheck = mailCheck;
})();
