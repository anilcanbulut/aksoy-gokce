(function(){
  var toast = document.querySelector('.toast'), tt;
  function say(msg){ toast.textContent = msg; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(function(){ toast.classList.remove('show'); }, 2800); }
  document.querySelectorAll('.burger').forEach(function(b){
    b.addEventListener('click', function(){
      var nav = b.closest('header').querySelector('nav');
      b.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
    });
  });
  document.querySelectorAll('.hdr nav a').forEach(function(a){
    a.addEventListener('click', function(){
      var nav = a.closest('nav'); nav.classList.remove('open');
      var b = nav.parentNode.querySelector('.burger'); if (b) b.setAttribute('aria-expanded', 'false');
    });
  });

  // ?konu=... ile gelen konuyu randevu formunda seçili getir
  var konu = new URLSearchParams(location.search).get('konu');
  if (konu) document.querySelectorAll('select[name=topic]').forEach(function(sel){
    for (var i = 0; i < sel.options.length; i++) if (sel.options[i].text === konu) sel.selectedIndex = i;
  });
  // E-posta için Web3Forms erişim anahtarı (web3forms.com). Yazılınca "E-posta ile Gönder" düğmesi görünür.
  var FORM_KEY = '';
  var WA_NUMBER = '905388396054';
  document.querySelectorAll('form').forEach(function(f){
    if (FORM_KEY) f.querySelector('button[value=mail]').hidden = false;
    f.addEventListener('submit', function(e){
      e.preventDefault();
      var via = (e.submitter && e.submitter.value) || 'wa';
      var v = function(n){ return f.elements[n].value.trim(); };
      var topic = f.elements.topic.selectedIndex > 0 ? v('topic') : '';
      f.querySelectorAll('.bad').forEach(function(x){ x.classList.remove('bad'); });
      var bad = [];
      if (!v('name')) bad.push(f.elements.name);
      if (via === 'mail' && !v('phone')) bad.push(f.elements.phone);
      if (!f.elements.kvkk.checked) bad.push(f.elements.kvkk.closest('label'));
      if (bad.length) {
        bad.forEach(function(x){ x.classList.add('bad'); });
        say(via === 'mail' ? 'Lütfen adınızı ve telefonunuzu yazın, KVKK metnini onaylayın.' : 'Lütfen adınızı yazın ve KVKK metnini onaylayın.');
        return;
      }
      if (via === 'wa') {
        var lines = ['Merhaba, web siteniz üzerinden randevu talebinde bulunmak istiyorum.', '', 'Ad Soyad: ' + v('name')];
        if (v('phone')) lines.push('Telefon: ' + v('phone'));
        if (v('email')) lines.push('E-posta: ' + v('email'));
        if (topic) lines.push('Konu: ' + topic);
        if (v('message')) lines.push('Mesaj: ' + v('message'));
        var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
        if (!window.open(url, '_blank')) location.href = url;
        say('WhatsApp açılıyor. Mesajı göndermeyi unutmayın.');
        return;
      }
      if (f.elements.botcheck.checked) return;
      e.submitter.disabled = true;
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ access_key: FORM_KEY, subject: 'Web sitesi randevu talebi: ' + v('name'), from_name: 'aksoygokceavukatlık.com.tr',
          'Ad Soyad': v('name'), 'Telefon': v('phone'), 'E-posta': v('email'), 'Konu': topic, 'Mesaj': v('message') })
      }).then(function(r){ return r.json(); }).then(function(d){
        if (!d.success) throw 0;
        f.reset(); say('Talebiniz iletildi. En kısa sürede size dönüş yapacağız.');
      }).catch(function(){
        say('Gönderilemedi. Lütfen WhatsApp veya telefonla ulaşın.');
      }).then(function(){ e.submitter.disabled = false; });
    });
  });
})();
