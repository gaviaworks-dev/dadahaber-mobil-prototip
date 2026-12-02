/* Bölümler konseptleri (Yasin Bey revize dokümanı madde 6, 2.12; Beyar onayıyla mobil lider çizdi). Ortak veri:
   sütunlar ekranlar/icerik/bolumler.html ile aynı (DADAHABER-10 §2); yeni veri uydurulmadı. Kural (M-90): "Bütün …
   haberleri" yok; bölümün bütün haberleri alt başlıkların başındaki "Tümü" ile açılır. */
window.BL = (function(){
  var SUTUN = {
    'Gündem': [['Temel Kategoriler', ['Siyaset', 'Toplum', 'Hukuk', 'Güvenlik', 'Çevre ve Afet']], ['Yerel Haberler', ['Yerel Haberler', 'İstanbul', 'Ankara', 'İzmir', 'Şehirler']], ['Özgün İçerikler', ['Özel Haber', 'Araştırma']]],
    'Spor': [['Branşlar', ['Futbol', 'Basketbol', 'Voleybol', 'Motor Sporları', 'Bisiklet', 'Tenis', 'Atletizm', 'Olimpiyatlar', 'E-Spor']], ['Servisler', ['Canlı Skor', 'Puan Durumu', 'Fikstür', 'Takımlar', 'Transfer', 'Millî Takım']], ['Takımlar', ['Galatasaray', 'Fenerbahçe', 'Beşiktaş', 'Trabzonspor', 'Süper Lig', 'Avrupa Ligleri']]],
    'Finans': [['Piyasalar', ['Piyasa Ekranı', 'Döviz', 'Altın', 'Borsa', 'Kripto Para', 'Akaryakıt Fiyatları', 'Faiz Oranları', 'Ekonomik Takvim']], ['Ekonomi', ['Türkiye Ekonomisi', 'Dünya Ekonomisi', 'Bankacılık', 'Kişisel Finans', 'Enflasyon']], ['Sektörler', ['İş Dünyası', 'Şirketler', 'Girişimcilik', 'Çalışma Hayatı', 'Enerji', 'Tarım', 'Sanayi', 'Gayrimenkul', 'Otomotiv']]],
    'Kadın': [['Gündem', ['Kadın Gündemi', 'Kadın Hakları', 'Toplumsal Cinsiyet', 'Kadın ve Hukuk', 'Kadın ve Çalışma Hayatı', 'Başarı Hikâyeleri']], ['Sağlık', ['Kadın Sağlığı', 'Hamilelik', 'Anne ve Çocuk']], ['Yaşam', ['Moda', 'Güzellik', 'Ev ve Yaşam', 'Astroloji', 'Kadın Yazarlar']]],
    'Savunma': [['Savunma Sanayii', ['Millî Projeler', 'İHA ve SİHA', 'Hava Platformları', 'Deniz Platformları', 'Kara Sistemleri', 'Füze ve Roket Sistemleri']], ['Güvenlik', ['Millî Güvenlik', 'Askerî Operasyonlar', 'Sınır Güvenliği', 'Terörle Mücadele', 'Uluslararası Güvenlik', 'NATO']], ['İçerikler', ['Savunma Teknolojileri', 'İhracat ve Anlaşmalar']]],
    'Dünya': [['Bölgeler', ['Avrupa', 'Orta Doğu', 'Amerika', 'Asya Pasifik', 'Afrika', 'Balkanlar', 'Kafkasya', 'Türk Dünyası']], ['Konular', ['Diplomasi', 'Küresel Siyaset', 'Savaş ve Çatışmalar', 'Göç', 'Uluslararası Kuruluşlar']]],
    'Kampüs': [['Sınav ve Eğitim', ['Eğitim ve Sınavlar', 'YKS', 'KPSS', 'ALES ve YDS', 'Sınav Takvimi']], ['Üniversite', ['Üniversiteler', 'Burslar', 'Yurtlar', 'Öğrenci Toplulukları']], ['Kariyer', ['Staj', 'Kariyer', 'Gençlerin Gündemi']]],
    'Keşfet': [['Anlık', ['Son Dakika', 'Canlı Gündem', 'Canlı Yayın', 'Dakika Dakika', 'Bugün Ne Oldu?', 'Gündem Takvimi', 'Güncellenen Haberler']], ['Teknoloji ve Bilim', ['Teknoloji', 'Yapay Zekâ', 'Bilim', 'Uzay', 'Siber Güvenlik', 'Oyun', 'Gelecek', 'İklim']],
      ['Sağlık ve Yaşam', ['Sağlık', 'Halk Sağlığı', 'Beslenme', 'Ruh Sağlığı', 'Seyahat', 'Gastronomi']], ['Kültür ve Sanat', ['Kültür ve Yaşam', 'Sinema', 'Dizi', 'Müzik', 'Kitap', 'Tiyatro', 'Sergi']],
      ['Keşfet Formatları', ['Dada Özet', 'Günün 5\'i', 'Dada Bağlam', 'Dada Doğrula', 'Farklı Bakışlar', 'Veri ve Harita', 'Sakin Akış']], ['Medya ve Arşiv', ['Video Haber', 'Foto Fokus', 'İnfografik', 'Podcast', 'Haber Dinle', 'Yazarlar', 'Arşiv']]]
  };
  /* Bölümün açıklaması: site menüsündeki alt metin (dadahaber.com menü; uygulamada kategori.aciklama) */
  var ACIKLAMA = { 'Gündem': 'Siyaset, toplum, hukuk, çevre ve yerel haberler.', 'Spor': 'Branşlar, canlı skorlar, puan durumu ve fikstür.',
    'Finans': 'Piyasalar, kişisel finans, sektörler ve iş dünyası.', 'Kadın': 'Kadın gündemi, sağlık, hak ve yaşam içerikleri.',
    'Savunma': 'Savunma sanayii, millî projeler ve güvenlik gündemi.', 'Dünya': 'Bölgeler, diplomasi ve küresel gelişmeler.',
    'Kampüs': 'Sınav, burs, staj ve üniversite hayatı.', 'Keşfet': 'Ana menüde yer almayan bütün kategoriler, formatlar ve anlık gelişmeler.' };
  function altlar(ad){ return [].concat.apply([], (SUTUN[ad] || []).map(function(s){ return s[1]; })); }
  function gorsel(b){ return G(b.haberler && b.haberler[0] && b.haberler[0].g || K.gorsel({ kat: b.ad })); }
  function cip(x, ad, ek){ return '<a class="k-cip' + (ek || '') + '" href="' + K.altYol(x, ad) + '">' + x + '</a>'; }
  function tumu(ad){ return '<a class="k-cip bl-tumu" href="' + K.bolumYol(ad) + '">Tümü</a>'; }
  /* Dinle ve İzle: menü çekmecesiyle aynı girişler ve ikonlar (ekranlar/icerik/bolumler.html) */
  var DI = [['fa-headphones', 'Haber Dinle', 'dinle'], ['fa-mobile-screen-button', 'Akış', 'akis'], ['fa-podcast', 'Podcast', 'podcast'], ['fa-circle-play', 'Video Haber', 'video'], ['fa-camera', 'Foto Fokus', 'fotoFokus'], ['fa-chart-pie', 'İnfografik', 'infografik']];
  function dinle(){ return '<section class="k-bl">' + K.bb({ baslik: 'Dinle ve İzle', ikon: 'fa-headphones' }) + '<div class="k-ic"><div class="k-mh"><div class="k-mh-k" style="margin-top:0">' +
    DI.map(function(x){ return '<a href="' + K.git(x[2]) + '">' + K.I(x[0]) + x[1] + '</a>'; }).join('') + '</div></div></div></section>'; }
  /* Alt başlıkların tamamı: alt sayfa içeriği (grup başlığı + çip ızgarası; ilk ızgaranın başında Tümü) */
  function gruplar(ad){ return (SUTUN[ad] || []).map(function(s, i){ return '<span class="k-grup-b"' + (i ? '' : ' style="margin-top:0"') + '>' + s[0] + '</span><div class="k-cip-izgara">' + (i ? '' : tumu(ad)) + s[1].map(function(x){ return cip(x, ad); }).join('') + '</div>'; }).join(''); }
  function kabuk(govde){
    var e = document.getElementById('ekran');
    e.innerHTML = govde + dinle() + '<div class="k-son"></div>';
    K.ustCubuk({ baslik: 'Bölümler', buyuk: true, eylemler: ['ara'] });
    K.altCubuk('bolum'); K.oynatici(); K.cekmece();
    return e;
  }
  return { SUTUN: SUTUN, ACIKLAMA: ACIKLAMA, altlar: altlar, gorsel: gorsel, cip: cip, tumu: tumu, gruplar: gruplar, kabuk: kabuk };
})();
