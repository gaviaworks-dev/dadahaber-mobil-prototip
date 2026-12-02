/* Bölümler sayfası konseptleri (Yasin Bey revize dokümanı madde 6, 2.12; Beyar: "yap, patrona ileteyim"). Bugünkü hal:
   ekranlar/icerik/bolumler.html (açılır satırlar + çip grupları). Üçünde de M-90 kuralı: "Bütün … haberleri" yok, "Tümü" var.
   Referanslar fikir düzeyinde (yapı ve düzen); bu çalışmada ekranları ayrıca açılıp incelenmedi. */
ALT = [
  { kod: "BL-A", ad: "Görsel ızgara", dosya: "bl-a.html", ref: ["<b>Apple News:</b> konu karoları", "<b>Google News:</b> konu ızgarası", "<b>Spotify:</b> göz at karoları"] },
  { kod: "BL-B", ad: "Sekmeli bölüm", dosya: "bl-b.html", ref: ["<b>BBC News:</b> bölüm sekmeleri", "<b>Flipboard:</b> konu kapağı", "<b>App Store:</b> kategori sayfası"] },
  { kod: "BL-C", ad: "Kapaklı kartlar", dosya: "bl-c.html", ref: ["<b>Netflix:</b> görselli raflar", "<b>The Guardian:</b> bölüm başlıkları", "<b>Instagram:</b> keşfet şeridi"] }
];
TAVSIYE = '<div class="eyb">TAVSİYE</div><h2>BL-C · Kapaklı kartlar</h2><p style="margin-top:10px">Bugünkü düzenin işini (bütün bölümler ve alt başlıklar tek sayfada) koruyup açılır-kapanır satırı kaldırıyor; her bölüm kendi görseli ve son haberiyle "konsept" bir vitrine dönüşüyor, "Tümü" her kartın altında ilk sırada. BL-A daha sade ama alt başlıklar bir dokunuş geride; BL-B tek bölüme odaklanıyor ama sekmeler arasında gezmek gerekiyor.</p>' +
  '<p style="margin-top:10px"><b>BL-A</b> artı: 8 bölüm tek bakışta, en sade. Eksi: alt başlıklar alt sayfada, bir adım daha. · <b>BL-B</b> artı: seçili bölümün bütün alt başlıkları okunaklı satırlarda. Eksi: aynı anda tek bölüm. · <b>BL-C</b> artı: görsel ve canlı (son haber), Tümü ve sık alt başlıklar elin altında. Eksi: sayfa uzun, 8 kart kaydırılarak geziliyor.</p>';
window.SEC = window.SEC || {}; SEC['bolumler'] = { ad: 'Bölümler (revize)', klasor: 'bolumler', alt: ALT, tavsiye: TAVSIYE };
