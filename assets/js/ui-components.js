/* ==========================================================================
   FERHAT SPOR — 3D İZOMETRİK SAHA, VANILLA-TILT, GSAP & PINTEREST DUVAR MOTORU
   Hero bölümü korunarak tüm sayfalarda zengin 3D etkileşim ve Masonry akışı sağlar
   ========================================================================== */

(function () {
  "use strict";

  function guvenliMetin(m) {
    if (typeof window.fsHtmlKacis === "function") return window.fsHtmlKacis(m);
    const d = document.createElement("div");
    d.textContent = String(m || "");
    return d.innerHTML;
  }

  const URUN_BEDEN_HARITASI = {
    "Ferhat Pro FIFA Maç Topu": ["5 Numara (FIFA Pro)", "4 Numara (Akademi)"],
    "GPS Performans Takip Yeleği": ["S", "M", "L", "XL"],
    "Pro Antrenman Forma Seti": ["S", "M", "L", "XL"],
    "Pro Grip Kaleci Eldiveni": ["8", "9", "10", "11"],
    "Ferhat Pro Karbon Krampon": ["41", "42", "43", "44"],
    "24'lü Çeviklik & Slalom Seti": ["24'lü Tam Set", "48'li Kulüp Paketi"],
    "Karbon Fiber Pro Tekmelik": ["S", "M", "L"],
    "Manyetik Pro Taktik Panosu": ["60x90 cm Tam Saha", "45x60 cm Soyunma Odası"]
  };

  const RAPOR_DETAYLARI = {
    "orta-saha": {
      etiket: "TAKTİK ANALİZ RAPORU • 13. HAFTA",
      baslik: "Orta Saha Geçiş Oyunu ve 3. Bölge Pas Haritası Raporu",
      yazar: "Murat Yıldız — Baş Maç Analisti (12 Kasım 2026)",
      ozet: "Süper Lig'de son 6 haftalık periyotta merkez orta saha oyuncularının baskı altındayken 3. bölgeye aktardığı dikine kilit pasların başarı oranı %71'den %84 seviyesine yükseldi.",
      maddeler: [
        "Arda Keskin maç başına 6.4 dikine hat kıran pas ile lig lideri konumunda.",
        "Merkez koridordan sağ iç koridora yapılan diyagonal paslar xG üretimini %31 artırdı.",
        "Top kaybı sonrası ilk 5 saniyede karşı pres (Gegenpress) başarısı %68 olarak ölçüldü.",
        "GPS yelek sensörlerine göre orta üçlünün ortalama mesafesi 11.6 km/90 dk."
      ],
      metrikler: [
        { ad: "Dikine Pas Başarısı", deger: "%84" },
        { ad: "Hat Kıran Pas / 90", deger: "6.4" },
        { ad: "Karşı Pres Kazanımı", deger: "%68" },
        { ad: "Ortalama Mesafe", deger: "11.6 km" }
      ]
    },
    "sprint-veri": {
      etiket: "FİZİKSEL & GPS TELEMETRİ RAPORU",
      baslik: "Kanat Oyuncuları Maksimum Sprint & Yüksek Şiddetli Koşu Verisi",
      yazar: "Selin Çay — Performans Uzmanı (10 Kasım 2026)",
      ozet: "10 Hz Ferhat Spor GPS Performans Takip Yelekleri üzerinden toplanan telemetri verileri, 70. dakikadan sonra yapılan kanat bindirmelerinin maç sonucuna doğrudan etki ettiğini gösteriyor.",
      maddeler: [
        "Burak Demirtaş 35.1 km/s anlık tepe hızıyla haftanın sprint rekorunu kırdı.",
        "25 km/s üzeri yüksek şiddetli koşu (HSR) mesafesinde %19 artış kaydedildi.",
        "Sprintler arası ortalama nabız toparlanma süresi 42 saniyeden 34 saniyeye indi.",
        "Karbon tabanlı krampon kullanan kanat oyuncularında ilk 5 metre ivmelenme +%6 daha yüksek."
      ],
      metrikler: [
        { ad: "Tepe Sprint Hızı", deger: "35.1 km/s" },
        { ad: "Sprint Adedi / Maç", deger: "34" },
        { ad: "Toparlanma Süresi", deger: "34 sn" },
        { ad: "HSR Mesafesi", deger: "1.18 km" }
      ]
    },
    "forvet-xg": {
      etiket: "TRANSFERMARKT & SCOUT ÖZEL DOSYASI",
      baslik: "Forvet Bitiricilik (xG) ve Sezonluk Piyasa Değeri Karşılaştırması",
      yazar: "Mert Öztürk — Scout Direktörü (08 Kasım 2026)",
      ozet: "Ceza sahası içi şut kalitesi (xGOT) ile gerçek gol çıktısı arasındaki pozitif fark, U24 santraforların piyasa değerinde ortalama +%18,5 değer artışı yarattı.",
      maddeler: [
        "Kerem Yılmaz 0.74 xG/90 ortalaması ve €4.80M piyasa değeriyle listenin zirvesinde.",
        "Tek vuruşla tamamlanan merkez hücum organizasyonlarında gol dönüşüm oranı %29.",
        "Savunma arkası koşularda ofsayta düşmeme zamanlaması geçen sezona göre %22 iyileşti.",
        "Avrupa kulüplerinin radarındaki 12 hücum oyuncusunun 7'si CRS veri altyapısıyla izleniyor."
      ],
      metrikler: [
        { ad: "Lider xG / 90", deger: "0.74" },
        { ad: "Değer Artışı (Ort.)", deger: "+%18.5" },
        { ad: "İzlenen Yetenek", deger: "12 Oyuncu" },
        { ad: "Gol Dönüşümü", deger: "%29" }
      ]
    }
  };

  const ARSIV_MAC_DETAYLARI = {
    "mac-13": {
      turnuva: "SÜPER LİG • 13. HAFTA ANALİZ RAPORU",
      baslik: "Anadolu Gücü 3 - 1 Karadeniz SK",
      stadyum: "Eryaman Stadyumu, Ankara • 10 Kasım 2026",
      timeline: ["14' ⚽ Kerem Yılmaz (1-0)", "42' ⚽ Emre Kaya (2-0)", "61' ⚽ Mert Aydın P. (2-1)", "78' ⚽ Barış Demir (3-1)"],
      istatistikler: [
        { ad: "Beklenen Gol (xG)", ev: "2.48", dep: "1.12", oranEv: 69 },
        { ad: "Topla Oynama", ev: "%57", dep: "%43", oranEv: 57 },
        { ad: "İsabetli Şut", ev: "8", dep: "4", oranEv: 67 },
        { ad: "3. Bölge Pas İsabeti", ev: "%84", dep: "%71", oranEv: 54 }
      ]
    },
    "mac-12": {
      turnuva: "SÜPER LİG • 12. HAFTA ANALİZ RAPORU",
      baslik: "Başkent SK 2 - 2 Ege Yıldızı",
      stadyum: "Gürsel Aksel Stadyumu, İzmir • 03 Kasım 2026",
      timeline: ["22' ⚽ Burak Demirtaş (1-0)", "35' ⚽ Caner Aksoy (1-1)", "68' ⚽ Burak Demirtaş (2-1)", "84' ⚽ Yusuf (2-2)"],
      istatistikler: [
        { ad: "Beklenen Gol (xG)", ev: "1.85", dep: "1.91", oranEv: 49 },
        { ad: "Topla Oynama", ev: "%51", dep: "%49", oranEv: 51 },
        { ad: "İsabetli Şut", ev: "6", dep: "7", oranEv: 46 },
        { ad: "Yüksek Şiddetli Sprint", ev: "198", dep: "204", oranEv: 49 }
      ]
    },
    "mac-11": {
      turnuva: "SÜPER LİG • 11. HAFTA ANALİZ RAPORU",
      baslik: "Marmara FK 1 - 0 Akdeniz Birliği",
      stadyum: "Atatürk Olimpiyat Stadyumu, İstanbul • 27 Ekim 2026",
      timeline: ["31' 🟨 Savunma Taktik Faul", "53' ⚽ Hakan Çelik (Asist: Oğuzhan)", "81' 🧤 Kritik Kaleci Kurtarışı"],
      istatistikler: [
        { ad: "Beklenen Gol (xG)", ev: "1.64", dep: "0.58", oranEv: 74 },
        { ad: "Topla Oynama", ev: "%62", dep: "%38", oranEv: 62 },
        { ad: "İsabetli Şut", ev: "5", dep: "2", oranEv: 71 },
        { ad: "Hava Topu Kazanımı", ev: "%78", dep: "%52", oranEv: 60 }
      ]
    },
    "mac-kupa": {
      turnuva: "TÜRKİYE KUPASI • 4. TUR ANALİZ RAPORU",
      baslik: "Trakya Spor 2 - 4 Anadolu Gücü",
      stadyum: "Çorlu Şehir Stadyumu, Tekirdağ • 20 Ekim 2026",
      timeline: ["11' ⚽ Kerem (0-1)", "19' ⚽ Emir (1-1)", "33' ⚽ Arda (1-2)", "49' ⚽ Kerem (1-3)", "71' ⚽ Serkan (2-3)", "88' ⚽ Arda (2-4)"],
      istatistikler: [
        { ad: "Beklenen Gol (xG)", ev: "1.30", dep: "3.05", oranEv: 30 },
        { ad: "Topla Oynama", ev: "%44", dep: "%56", oranEv: 44 },
        { ad: "İsabetli Şut", ev: "5", dep: "10", oranEv: 33 },
        { ad: "Kilit Pas", ev: "8", dep: "17", oranEv: 32 }
      ]
    }
  };

  // 3D İzometrik Saha Koordinatları & Pas Bağlantıları (Sol -> Sağ Hücum Yönü)
  const SAHA_3D_FORMASYONLAR = {
    "4-3-3": {
      baglantilar: [[5, 3], [5, 4], [3, 4], [3, 0], [4, 1], [4, 2], [0, 1], [2, 1]],
      noktalar: [
        { baslik: "SOL KANAT", alt: "%38 Atak", x: 74, y: 20, ozet: "Sol Kanat (4-3-3): %38 hücum yoğunluğu • 14 kilit orta • 0.86 xA", xg: "0.86 xA", ppda: "7.1", hiz: "33.8 km/s" },
        { baslik: "SANTRAFOR", alt: "1.42 xG", x: 84, y: 50, ozet: "Ceza Sahası Forvet (4-3-3): 1.42 xG • 9 isabetli şut • %64 ikili mücadele", xg: "1.42 xG", ppda: "6.8", hiz: "34.4 km/s" },
        { baslik: "SAĞ KANAT", alt: "35.1 km/s", x: 74, y: 80, ozet: "Sağ Kanat (4-3-3): 35.1 km/s sprint rekoru • 11 başarılı dripling", xg: "0.64 xA", ppda: "7.5", hiz: "35.1 km/s" },
        { baslik: "8 NUMARA", alt: "%91 Pas", x: 48, y: 30, ozet: "Sol İç Orta Saha (4-3-3): %91 pas isabeti • 14 hat kıran dikine pas", xg: "0.52 xG", ppda: "7.2", hiz: "11.9 km" },
        { baslik: "ÖN PRES 10", alt: "PPDA 6.4", x: 54, y: 68, ozet: "Sağ İç / Pres Hattı (4-3-3): 12 rakip yarı saha top kapma • 4 geçiş şutu", xg: "0.78 xG", ppda: "6.4", hiz: "218 Sprint" },
        { baslik: "SAVUNMA & GK", alt: "0.68 xGA", x: 22, y: 50, ozet: "Savunma & Kaleci (4-3-3): Yalnızca 0.68 xGA şut izni • %82 hava hakimiyeti", xg: "0.68 xGA", ppda: "8.9", hiz: "%82 Hava" }
      ]
    },
    "4-2-3-1": {
      baglantilar: [[5, 3], [3, 4], [3, 0], [4, 1], [4, 2], [0, 1], [2, 1]],
      noktalar: [
        { baslik: "SOL İÇ KANAT", alt: "0.74 xA", x: 68, y: 20, ozet: "Sol İç Kanat (4-2-3-1): İçe kat eden ters ayak • 7 şut pası • 0.74 xA", xg: "0.74 xA", ppda: "7.8", hiz: "33.4 km/s" },
        { baslik: "TEK FORVET", alt: "1.56 xG", x: 86, y: 50, ozet: "Uç Forvet (4-2-3-1): 1.56 xG • 16 ceza sahası topla buluşma", xg: "1.56 xG", ppda: "7.0", hiz: "34.2 km/s" },
        { baslik: "SAĞ HÜCUM", alt: "%76 Çalım", x: 68, y: 80, ozet: "Sağ Hücum (4-2-3-1): %76 bire bir adam eksiltme • 9 çizgiye iniş", xg: "0.58 xA", ppda: "8.0", hiz: "34.9 km/s" },
        { baslik: "ÇİFT PİVOT 6", alt: "%93 Pas", x: 40, y: 38, ozet: "Çift Pivot (4-2-3-1): %93 pas güvenliği • 15 top kesme • merkez kilit", xg: "0.34 xG", ppda: "7.6", hiz: "12.1 km" },
        { baslik: "10 NUMARA", alt: "11 Kilit Pas", x: 64, y: 50, ozet: "10 Numara (4-2-3-1): Hatlar arası 11 kilit pas • 0.89 xG+xA katkısı", xg: "0.89 xA", ppda: "6.9", hiz: "11.6 km" },
        { baslik: "4'LÜ DEFANS", alt: "0.54 xGA", x: 20, y: 50, ozet: "Dörtlü Savunma Bloku (4-2-3-1): 0.54 xGA • yüksek ofsayt çizgisi uyumu", xg: "0.54 xGA", ppda: "9.1", hiz: "%85 Hava" }
      ]
    },
    "3-5-2": {
      baglantilar: [[5, 3], [5, 0], [5, 2], [3, 4], [0, 1], [2, 4], [4, 1]],
      noktalar: [
        { baslik: "SOL KANAT BEK", alt: "12.4 km", x: 58, y: 15, ozet: "Sol Kanat Bek (3-5-2): Tam koridor dominasyonu • 12.4 km koşu • 11 orta", xg: "0.69 xA", ppda: "7.3", hiz: "34.1 km/s" },
        { baslik: "İKİLİ FORVET A", alt: "1.78 xG", x: 83, y: 38, ozet: "Çift Santrafor (3-5-2): 1.78 kombine xG • stoper eşleşmesinde %69 üstünlük", xg: "1.78 xG", ppda: "6.5", hiz: "34.6 km/s" },
        { baslik: "SAĞ KANAT BEK", alt: "34.8 km/s", x: 58, y: 85, ozet: "Sağ Kanat Bek (3-5-2): 34.8 km/s bindirme • 8 ceza sahası kesme pas", xg: "0.72 xA", ppda: "7.4", hiz: "34.8 km/s" },
        { baslik: "REGİSTA / 6", alt: "19 Uzun Pas", x: 42, y: 50, ozet: "Derin Oyun Kurucu (3-5-2): 19 diyagonal kanat değişimi • %90 isabet", xg: "0.45 xA", ppda: "7.2", hiz: "%90 Uzun" },
        { baslik: "YARDIMCI ST", alt: "0.94 xG+xA", x: 78, y: 64, ozet: "Gezici İkinci Forvet (3-5-2): Yarı alan bağlantı oyunu • 0.94 xG+xA", xg: "0.94 xG", ppda: "6.7", hiz: "33.9 km/s" },
        { baslik: "3'LÜ STOPER", alt: "%86 Hava", x: 20, y: 50, ozet: "Üçlü Stoper Hattı (3-5-2): %86 hava topu kazanımı • 3'lü geriden oyun kurma", xg: "0.62 xGA", ppda: "8.4", hiz: "%86 Hava" }
      ]
    }
  };

  function vanillaTiltBaslat(kapsam) {
    if (typeof window.VanillaTilt === "undefined") return;
    const masaustu =
      window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!masaustu) return;

    const secici =
      ".fs-3d-kpi-kart, .fs-oyuncu-kart, .fs-rapor-pin-kart, .fs-urun-kart, .fs-duvar-pin-kart";
    const hedefler = (kapsam || document).querySelectorAll(secici);
    hedefler.forEach(function (el) {
      if (!el.vanillaTilt) {
        window.VanillaTilt.init(el, {
          max: 7,
          speed: 400,
          perspective: 1050,
          glare: true,
          "max-glare": 0.16,
          scale: 1.015
        });
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    const hareketAzalt =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. VANILLA-TILT 3D HOLOGRAFİK KARTLARI BAŞLAT
    vanillaTiltBaslat(document);

    // 2. GSAP + SCROLLTRIGGER AKICI 3D GİRİŞ ANİMASYONLARI
    if (typeof window.gsap !== "undefined" && !hareketAzalt) {
      if (typeof window.ScrollTrigger !== "undefined") {
        window.gsap.registerPlugin(window.ScrollTrigger);

        const gruplar = [
          ".fs-3d-kpi-kart",
          ".fs-bento-kutu",
          ".fs-rapor-pin-kart",
          ".fs-duvar-pin-kart"
        ];
        gruplar.forEach(function (secici) {
          const elemanlar = document.querySelectorAll(secici);
          if (elemanlar.length > 0) {
            window.gsap.fromTo(
              elemanlar,
              { opacity: 0, y: 34, scale: 0.96 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.65,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform",
                scrollTrigger: {
                  trigger: elemanlar[0],
                  start: "top 88%",
                  once: true
                }
              }
            );
          }
        });
      }
    }

    // 3. CTRL+K ARAMA KISAYOLU & SCROLLSPY
    const aramaInput = document.getElementById("fsUstAramaInput");
    const aramaGrup = aramaInput ? aramaInput.closest(".fs-arama-grup") : null;
    if (aramaInput && aramaGrup && !aramaGrup.querySelector(".fs-arama-kisayol-rozet")) {
      const kisayol = document.createElement("span");
      kisayol.className = "fs-arama-kisayol-rozet";
      kisayol.textContent = "Ctrl+K";
      aramaGrup.insertBefore(kisayol, aramaInput.nextSibling);
    }

    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && aramaInput) {
        e.preventDefault();
        aramaInput.focus();
        aramaInput.select();
      }
    });

    const bolumLinkleri = Array.from(document.querySelectorAll('.fs-navigasyon a.fs-nav-link[href^="#"]'));
    if (bolumLinkleri.length > 1) {
      const bolumler = bolumLinkleri
        .map(function (link) {
          const hedef = document.getElementById(link.getAttribute("href").slice(1));
          return hedef ? { link: link, hedef: hedef } : null;
        })
        .filter(Boolean);

      window.addEventListener(
        "scroll",
        function () {
          const konum = (window.scrollY || window.pageYOffset) + 170;
          let aktif = bolumler[0];
          bolumler.forEach(function (b) {
            if (b.hedef.offsetTop <= konum) aktif = b;
          });
          if (aktif) {
            bolumLinkleri.forEach(function (l) { l.classList.remove("fs-aktif"); });
            aktif.link.classList.add("fs-aktif");
          }
        },
        { passive: true }
      );
    }

    // 4. PINTEREST MASONRY AKICI FİLTRELEME (OYUNCU, MAĞAZA, ARŞİV & WALL OF LOVE)
    function yumusakFiltreBagla(butonSecici, butonAttr, kapsayiciSecici, kartAttr) {
      const butonlar = document.querySelectorAll(butonSecici);
      const kapsayici = document.querySelector(kapsayiciSecici);
      if (!butonlar.length || !kapsayici) return;

      butonlar.forEach(function (btn) {
        btn.addEventListener("click", function () {
          butonlar.forEach(function (b) { b.classList.remove("fs-aktif"); });
          btn.classList.add("fs-aktif");
          const secilen = btn.getAttribute(butonAttr);
          const kartlar = kapsayici.querySelectorAll("[" + kartAttr + "]");
          kartlar.forEach(function (kart, idx) {
            const goster = secilen === "tumu" || kart.getAttribute(kartAttr) === secilen;
            if (goster) {
              kart.style.display = "";
              kart.classList.remove("fs-filtre-oge-goster");
              void kart.offsetWidth;
              kart.style.animationDelay = (idx * 0.04) + "s";
              kart.classList.add("fs-filtre-oge-goster", "fs-gorundu");
            } else {
              kart.style.display = "none";
            }
          });
        });
      });
    }

    yumusakFiltreBagla("[data-mevki-filtre]", "data-mevki-filtre", "#fsOyuncuKartListesi", "data-mevki");
    yumusakFiltreBagla("[data-urun-filtre]", "data-urun-filtre", "#fsMagazaUrunIzgara", "data-urun-kategori");
    yumusakFiltreBagla("[data-arsiv-filtre]", "data-arsiv-filtre", "#fsArsivKartListesi", "data-turnuva");
    yumusakFiltreBagla("[data-yorum-filtre]", "data-yorum-filtre", "#fsPinterestYorumDuvari", "data-yorum-tur");

    // 5. SON MAÇ SKORU AÇILIR ÇEKMECE
    const macAnalizBtn = document.getElementById("fsMacAnalizToggleBtn");
    const macDetayCekmece = document.getElementById("fsMacDetayCekmece");
    if (macAnalizBtn && macDetayCekmece) {
      macAnalizBtn.addEventListener("click", function () {
        const acikMi = macDetayCekmece.classList.toggle("fs-acik");
        macAnalizBtn.classList.toggle("fs-acik", acikMi);
        macAnalizBtn.setAttribute("aria-expanded", acikMi ? "true" : "false");
      });
    }

    // 6. GERÇEK 3D İZOMETRİK STADYUM SAHASI, LAZER PAS AĞI & FARE KAMERA AÇISI
    const sahne3d = document.getElementById("fs3dStadyumSahne");
    const tabla3d = document.getElementById("fs3dSahaTabla");
    const pasSvg = document.getElementById("fs3dPasAgiSvg");
    const pinler3d = Array.from(document.querySelectorAll(".fs-3d-oyuncu-pin"));
    const isiKatmani = document.getElementById("fsTaktikIsiKatmani");
    const taktikOzet = document.getElementById("fsTaktikOzetMetin");
    const miniXg = document.getElementById("fsTaktikMiniXg");
    const miniPpda = document.getElementById("fsTaktikMiniPpda");
    const miniHiz = document.getElementById("fsTaktikMiniHiz");

    let aktifFormasyon = "4-3-3";
    let aktifPinIndeks = 0;
    let aktifKameraModu = "3d";

    function pasAginiCiz() {
      if (!pasSvg) return;
      const f = SAHA_3D_FORMASYONLAR[aktifFormasyon];
      if (!f) return;

      const cizgiler = f.baglantilar
        .map(function (cift) {
          const pA = f.noktalar[cift[0]];
          const pB = f.noktalar[cift[1]];
          const vurgulu = cift[0] === aktifPinIndeks || cift[1] === aktifPinIndeks;
          return (
            '<line x1="' + pA.x + '%" y1="' + pA.y + '%" x2="' + pB.x + '%" y2="' + pB.y + '%" ' +
            'class="fs-lazer-pas-hatti" style="stroke:' +
            (vurgulu ? "#ff2a55" : "#22d3ee") +
            ";stroke-width:" +
            (vurgulu ? "3" : "1.8") +
            ";opacity:" +
            (vurgulu ? "0.95" : "0.45") +
            ';" />'
          );
        })
        .join("");

      pasSvg.innerHTML = cizgiler;
    }

    function saha3dGuncelle() {
      const f = SAHA_3D_FORMASYONLAR[aktifFormasyon];
      if (!f) return;

      f.noktalar.forEach(function (n, idx) {
        const pin = pinler3d[idx];
        if (!pin) return;
        pin.style.left = n.x + "%";
        pin.style.top = n.y + "%";
        pin.classList.toggle("fs-aktif", idx === aktifPinIndeks);
        const st = pin.querySelector("strong");
        const sp = pin.querySelector("span");
        if (st) st.textContent = n.baslik;
        if (sp) sp.textContent = n.alt;
      });

      const secili = f.noktalar[aktifPinIndeks] || f.noktalar[0];
      if (isiKatmani) {
        isiKatmani.style.left = secili.x + "%";
        isiKatmani.style.top = secili.y + "%";
      }
      if (taktikOzet) taktikOzet.textContent = secili.ozet;
      if (miniXg) miniXg.textContent = secili.xg;
      if (miniPpda) miniPpda.textContent = secili.ppda + " PPDA";
      if (miniHiz) miniHiz.textContent = secili.hiz;

      pasAginiCiz();
    }

    if (sahne3d && pinler3d.length === 6) {
      saha3dGuncelle();

      pinler3d.forEach(function (pin, idx) {
        pin.addEventListener("click", function () {
          aktifPinIndeks = idx;
          saha3dGuncelle();
        });
      });

      document.querySelectorAll("[data-dizilis-sec]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          document.querySelectorAll("[data-dizilis-sec]").forEach(function (b) { b.classList.remove("fs-aktif"); });
          btn.classList.add("fs-aktif");
          aktifFormasyon = btn.getAttribute("data-dizilis-sec");
          const baslik = document.getElementById("fsTaktikPanelBaslik");
          if (baslik) baslik.textContent = "3D İzometrik " + aktifFormasyon + " Taktik & Lazer Pas Sahnesi";
          saha3dGuncelle();
        });
      });

      document.querySelectorAll("[data-kamera-aci]").forEach(function (kBtn) {
        kBtn.addEventListener("click", function () {
          document.querySelectorAll("[data-kamera-aci]").forEach(function (b) { b.classList.remove("fs-aktif"); });
          kBtn.classList.add("fs-aktif");
          aktifKameraModu = kBtn.getAttribute("data-kamera-aci");
          sahne3d.classList.remove("fs-mod-2d", "fs-mod-yan");
          if (tabla3d) tabla3d.style.transform = "";
          if (aktifKameraModu === "2d") sahne3d.classList.add("fs-mod-2d");
          if (aktifKameraModu === "yan") sahne3d.classList.add("fs-mod-yan");
        });
      });

      // Fare Hareketine Duyarlı Canlı 3D Stadyum Kamera Orbiti
      if (!hareketAzalt) {
        sahne3d.addEventListener("mousemove", function (e) {
          if (aktifKameraModu !== "3d" || !tabla3d) return;
          const r = sahne3d.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          const rotX = (50 - ny * 10).toFixed(2);
          const rotZ = (-14 + nx * 14).toFixed(2);
          tabla3d.style.transform =
            "rotateX(" + rotX + "deg) rotateZ(" + rotZ + "deg) scale(0.95)";
        });

        sahne3d.addEventListener("mouseleave", function () {
          if (aktifKameraModu === "3d" && tabla3d) {
            tabla3d.style.transform = "";
          }
        });
      }
    }

    // 7. SCOUT 2 OYUNCU KARŞILAŞTIRMA SİSTEMİ
    let seciliKiyasOyuncular = [];
    const kiyasTepsi = document.getElementById("fsKarsilastirTepsi");
    const kiyasSlotlar = document.getElementById("fsTepsiOyuncular");
    const kiyasBaslatBtn = document.getElementById("fsKiyasModalAcBtn");

    function kiyasTepsisiniGuncelle() {
      document.querySelectorAll("[data-karsilastir-oyuncu]").forEach(function (btn) {
        const ad = btn.getAttribute("data-karsilastir-oyuncu");
        const seciliMi = seciliKiyasOyuncular.includes(ad);
        btn.classList.toggle("fs-secili", seciliMi);
        btn.innerHTML = seciliMi
          ? '<i class="fa-solid fa-check"></i> Seçildi'
          : '<i class="fa-solid fa-code-compare"></i> Kıyasla';
      });

      if (!kiyasTepsi || !kiyasSlotlar) return;
      if (seciliKiyasOyuncular.length === 0) {
        kiyasTepsi.classList.remove("fs-goster");
        return;
      }

      const profiller = (window.FsCharts && window.FsCharts.profiller) || {};
      let html = "";
      for (let i = 0; i < 2; i++) {
        const ad = seciliKiyasOyuncular[i];
        if (ad && profiller[ad]) {
          html +=
            '<div class="fs-tepsi-slot">' +
              '<img src="' + guvenliMetin(profiller[ad].logo) + '" alt="">' +
              "<span>" + guvenliMetin(ad) + "</span>" +
            "</div>";
        } else {
          html += '<div class="fs-tepsi-slot fs-bos">2. Oyuncuyu Seçin</div>';
        }
        if (i === 0) html += '<span class="text-secondary fw-bold small">VS</span>';
      }
      kiyasSlotlar.innerHTML = html;
      if (kiyasBaslatBtn) {
        kiyasBaslatBtn.disabled = seciliKiyasOyuncular.length < 2;
        kiyasBaslatBtn.style.opacity = seciliKiyasOyuncular.length < 2 ? "0.55" : "1";
      }
      kiyasTepsi.classList.add("fs-goster");
    }

    // 8. WALL OF LOVE — SESLİ NOT DALGA BOYU, MİKRO REAKSİYON & CANLI PİN EKLEME
    let sesZamanlayici = null;
    document.addEventListener("click", function (e) {
      // Sesli teknik direktör notu simülasyonu
      const sesBtn = e.target.closest("[data-ses-oynat]");
      if (sesBtn) {
        const kutu = sesBtn.closest(".fs-ses-notu-kutu");
        const sureEl = kutu ? kutu.querySelector("[data-ses-sure]") : null;
        if (!kutu) return;

        const caliyorMu = kutu.classList.toggle("fs-caliyor");
        sesBtn.innerHTML = caliyorMu
          ? '<i class="fa-solid fa-pause"></i>'
          : '<i class="fa-solid fa-play"></i>';

        if (sesZamanlayici) {
          clearInterval(sesZamanlayici);
          sesZamanlayici = null;
        }

        if (caliyorMu && sureEl) {
          let sn = 1;
          sesZamanlayici = setInterval(function () {
            sn += 1;
            if (sn > 42) {
              clearInterval(sesZamanlayici);
              kutu.classList.remove("fs-caliyor");
              sesBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
              sureEl.textContent = "0:42";
              return;
            }
            sureEl.textContent = "0:" + String(sn).padStart(2, "0");
          }, 1000);
        }
        return;
      }

      // Yorum kartı mikro-reaksiyon alkış/ateş butonu
      const reaksiyonBtn = e.target.closest("[data-reaksiyon]");
      if (reaksiyonBtn) {
        const aktifMi = reaksiyonBtn.classList.toggle("fs-aktif");
        const sayacEl = reaksiyonBtn.querySelector("span");
        if (sayacEl) {
          const mevcut = parseInt(sayacEl.textContent, 10) || 0;
          sayacEl.textContent = String(aktifMi ? mevcut + 1 : Math.max(0, mevcut - 1));
        }
        return;
      }

      // Scout karşılaştırma butonları
      const kiyasBtn = e.target.closest("[data-karsilastir-oyuncu]");
      if (kiyasBtn) {
        const ad = kiyasBtn.getAttribute("data-karsilastir-oyuncu");
        const idx = seciliKiyasOyuncular.indexOf(ad);
        if (idx > -1) {
          seciliKiyasOyuncular.splice(idx, 1);
        } else {
          if (seciliKiyasOyuncular.length >= 2) seciliKiyasOyuncular.shift();
          seciliKiyasOyuncular.push(ad);
        }
        kiyasTepsisiniGuncelle();
        if (seciliKiyasOyuncular.length === 2 && typeof window.fsBildirimGoster === "function") {
          window.fsBildirimGoster("2 oyuncu seçildi! 'Radar Kıyasla' butonuna tıklayın.");
        }
        return;
      }

      if (e.target.closest("#fsKiyasTemizleBtn")) {
        seciliKiyasOyuncular = [];
        kiyasTepsisiniGuncelle();
        return;
      }

      if (e.target.closest("#fsKiyasModalAcBtn")) {
        if (seciliKiyasOyuncular.length < 2) return;
        if (typeof window.fsModalAc === "function") window.fsModalAc("fsKarsilastirModal");
        if (window.FsCharts && typeof window.FsCharts.karsilastirmaRadarCiz === "function") {
          setTimeout(function () {
            window.FsCharts.karsilastirmaRadarCiz(seciliKiyasOyuncular[0], seciliKiyasOyuncular[1]);
          }, 60);
        }
        return;
      }

      if (e.target.closest("#fsKarsilastirModalKapatBtn") || e.target.id === "fsKarsilastirModal") {
        if (typeof window.fsModalKapat === "function") window.fsModalKapat("fsKarsilastirModal");
        return;
      }
    });

    // Wall of Love Yeni Pin Ekleme Formu
    const yeniYorumForm = document.getElementById("fsYeniYorumForm");
    const yorumDuvari = document.getElementById("fsPinterestYorumDuvari");
    if (yeniYorumForm && yorumDuvari) {
      yeniYorumForm.addEventListener(
        "submit",
        function (e) {
          e.preventDefault();
          e.stopImmediatePropagation();

          const ad = document.getElementById("fsYorumAd").value.trim();
          const unvan = document.getElementById("fsYorumUnvan").value.trim();
          const icerik = document.getElementById("fsYorumIcerik").value.trim();
          if (!ad || !unvan || !icerik) return;

          const yeniPin = document.createElement("article");
          yeniPin.className = "fs-duvar-pin-kart fs-vurgulu-pin fs-filtre-oge-goster";
          yeniPin.setAttribute("data-yorum-tur", "analiz");
          yeniPin.innerHTML =
            '<div class="fs-pin-yazar-ust">' +
              '<div class="fs-pin-yazar-sol">' +
                '<img src="assets/img/logo-ferhatspor.png" alt="" class="fs-pin-kulup-arma">' +
                "<div>" +
                  "<h4>" + guvenliMetin(ad) + ' <i class="fa-solid fa-circle-check fs-dogrulanmis-ikon"></i></h4>' +
                  "<span>" + guvenliMetin(unvan) + "</span>" +
                "</div>" +
              "</div>" +
              '<span class="fs-pin-kategori-etiket">YENİ PİN</span>' +
            "</div>" +
            '<p class="fs-pin-yorum-metin">"' + guvenliMetin(icerik) + '"</p>' +
            '<div class="fs-pin-alt-etkilesim">' +
              "<span>Az önce eklendi</span>" +
              '<div class="fs-reaksiyon-grup">' +
                '<button type="button" class="fs-reaksiyon-hap fs-aktif" data-reaksiyon>🔥 <span>1</span></button>' +
                '<button type="button" class="fs-reaksiyon-hap" data-reaksiyon>👏 <span>0</span></button>' +
              "</div>" +
            "</div>";

          yorumDuvari.prepend(yeniPin);
          vanillaTiltBaslat(yorumDuvari);
          if (typeof window.fsBildirimGoster === "function") {
            window.fsBildirimGoster("Deneyiminiz Pinterest Kulüp Duvarı'na pinlendi!");
          }
          yeniYorumForm.reset();
        },
        true
      );
    }

    // 9. RAPOR OKUMA MODALI
    let aktifRaporAnahtari = "orta-saha";
    document.addEventListener("click", function (e) {
      const raporKart = e.target.closest("[data-rapor-oku]");
      if (raporKart && document.getElementById("fsMakaleRaporModal")) {
        aktifRaporAnahtari = raporKart.getAttribute("data-rapor-oku");
        const veri = RAPOR_DETAYLARI[aktifRaporAnahtari];
        if (!veri) return;

        document.getElementById("fsMakaleModalEtiket").textContent = veri.etiket;
        document.getElementById("fsMakaleModalBaslik").textContent = veri.baslik;
        document.getElementById("fsMakaleModalYazar").textContent = veri.yazar;
        document.getElementById("fsMakaleModalOzet").textContent = veri.ozet;
        document.getElementById("fsMakaleModalMaddeler").innerHTML = veri.maddeler
          .map(function (m) {
            return '<li class="mb-2"><i class="fa-solid fa-circle-check text-success me-2"></i>' + guvenliMetin(m) + "</li>";
          })
          .join("");
        document.getElementById("fsMakaleModalMetrikler").innerHTML = veri.metrikler
          .map(function (m) {
            return (
              '<div class="fs-modal-bilgi-oge">' +
                '<i class="fa-solid fa-bolt"></i>' +
                "<div><span>" + guvenliMetin(m.ad) + "</span><strong>" + guvenliMetin(m.deger) + "</strong></div>" +
              "</div>"
            );
          })
          .join("");

        if (typeof window.fsModalAc === "function") window.fsModalAc("fsMakaleRaporModal");
        return;
      }

      if (e.target.closest("#fsMakaleRaporIndirBtn")) {
        const v = RAPOR_DETAYLARI[aktifRaporAnahtari];
        if (!v) return;
        const metin = [
          "FERHAT SPOR — " + v.etiket,
          v.baslik,
          v.yazar,
          "--------------------------------------------",
          v.ozet,
          "",
          "ÖNE ÇIKAN BULGULAR:",
          ...v.maddeler.map(function (m) { return "• " + m; })
        ].join("\n");
        const blob = new Blob([metin], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "FerhatSpor-" + aktifRaporAnahtari + "-analiz.txt";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        if (typeof window.fsBildirimGoster === "function") {
          window.fsBildirimGoster("Analiz raporu cihazınıza indirildi.");
        }
        return;
      }

      if (e.target.closest("#fsMakaleModalKapatBtn") || e.target.id === "fsMakaleRaporModal") {
        if (typeof window.fsModalKapat === "function") window.fsModalKapat("fsMakaleRaporModal");
      }
    });

    // 10. SIRALANABİLİR LİG TABLOSU & ARŞİV DETAY MODALI
    const ligTablo = document.getElementById("fsLigTablosu");
    if (ligTablo) {
      const basliklar = ligTablo.querySelectorAll("th[data-sirala-sutun]");
      let aktifSutun = "7";
      let azalanMi = true;

      basliklar.forEach(function (th) {
        th.addEventListener("click", function () {
          const sutunIdx = parseInt(th.getAttribute("data-sirala-sutun"), 10);
          if (String(sutunIdx) === aktifSutun) azalanMi = !azalanMi;
          else {
            aktifSutun = String(sutunIdx);
            azalanMi = true;
          }

          basliklar.forEach(function (b) {
            b.classList.remove("fs-aktif-sirala");
            const ik = b.querySelector(".fs-sirala-ikon");
            if (ik) ik.className = "fa-solid fa-sort fs-sirala-ikon";
          });

          th.classList.add("fs-aktif-sirala");
          const ikon = th.querySelector(".fs-sirala-ikon");
          if (ikon) {
            ikon.className = azalanMi
              ? "fa-solid fa-arrow-down-wide-short fs-sirala-ikon"
              : "fa-solid fa-arrow-up-short-wide fs-sirala-ikon";
          }

          const tbody = ligTablo.querySelector("tbody");
          const satirlar = Array.from(tbody.querySelectorAll("tr"));
          satirlar.sort(function (a, b) {
            const da = parseFloat(a.children[sutunIdx].textContent.replace(",", ".")) || 0;
            const db = parseFloat(b.children[sutunIdx].textContent.replace(",", ".")) || 0;
            return azalanMi ? db - da : da - db;
          });

          const rozetRenkler = ["bg-success", "bg-primary", "bg-info text-dark", "bg-secondary", "bg-secondary"];
          satirlar.forEach(function (tr, i) {
            const siraRozet = tr.querySelector("td:first-child .badge");
            if (siraRozet) {
              siraRozet.className = "badge " + (rozetRenkler[i] || "bg-secondary");
              siraRozet.textContent = String(i + 1);
            }
            tr.classList.remove("fs-filtre-oge-goster");
            void tr.offsetWidth;
            tr.classList.add("fs-filtre-oge-goster");
            tbody.appendChild(tr);
          });
        });
      });
    }

    const arsivArama = document.getElementById("fsArsivAramaInput");
    if (arsivArama) {
      arsivArama.addEventListener("input", function () {
        const aranan = arsivArama.value.trim().toLowerCase();
        const aktifTurnuvaBtn = document.querySelector("[data-arsiv-filtre].fs-aktif");
        const turnuva = aktifTurnuvaBtn ? aktifTurnuvaBtn.getAttribute("data-arsiv-filtre") : "tumu";
        document.querySelectorAll("#fsArsivKartListesi [data-turnuva]").forEach(function (kart) {
          const turnuvaUygun = turnuva === "tumu" || kart.getAttribute("data-turnuva") === turnuva;
          const metinUygun = !aranan || kart.textContent.toLowerCase().includes(aranan);
          kart.style.display = turnuvaUygun && metinUygun ? "" : "none";
        });
      });
    }

    document.addEventListener("click", function (e) {
      const arsivBtn = e.target.closest("[data-arsiv-detay]");
      if (arsivBtn && document.getElementById("fsArsivDetayModal")) {
        const veri = ARSIV_MAC_DETAYLARI[arsivBtn.getAttribute("data-arsiv-detay")];
        if (!veri) return;
        document.getElementById("fsArsivModalEtiket").textContent = veri.turnuva;
        document.getElementById("fsArsivModalBaslik").textContent = veri.baslik;
        document.getElementById("fsArsivModalStadyum").textContent = veri.stadyum;
        document.getElementById("fsArsivModalTimeline").innerHTML = veri.timeline
          .map(function (o) { return '<span class="fs-timeline-olay">' + guvenliMetin(o) + "</span>"; })
          .join("");
        document.getElementById("fsArsivModalBarlar").innerHTML = veri.istatistikler
          .map(function (ist) {
            return (
              '<div class="fs-karsilastirma-bar-satir">' +
                '<div class="fs-karsilastirma-ust">' +
                  '<span class="fs-ev-deger">' + guvenliMetin(ist.ev) + "</span>" +
                  "<span>" + guvenliMetin(ist.ad) + "</span>" +
                  '<span class="fs-dep-deger">' + guvenliMetin(ist.dep) + "</span>" +
                "</div>" +
                '<div class="fs-cift-bar-iz">' +
                  '<div class="fs-cift-bar-ev" style="width:' + ist.oranEv + '%"></div>' +
                  '<div class="fs-cift-bar-dep" style="width:' + (100 - ist.oranEv) + '%"></div>' +
                "</div>" +
              "</div>"
            );
          })
          .join("");
        if (typeof window.fsModalAc === "function") window.fsModalAc("fsArsivDetayModal");
        return;
      }

      if (e.target.closest("#fsArsivModalKapatBtn") || e.target.id === "fsArsivDetayModal") {
        if (typeof window.fsModalKapat === "function") window.fsModalKapat("fsArsivDetayModal");
      }
    });

    // 11. HIZLI İNCELE BEDEN/ADET & SAĞDAN AÇILIR MİNİ SEPET ÇEKMECESİ
    let modalAdet = 1;
    const urunModalIcerik = document.querySelector("#fsUrunDetayModal .fs-urun-modal-icerik");
    const urunModalSepetBtn = document.getElementById("fsUrunModalSepetBtn");
    if (urunModalIcerik && urunModalSepetBtn && !document.getElementById("fsModalVaryantAlani")) {
      const varyantDiv = document.createElement("div");
      varyantDiv.id = "fsModalVaryantAlani";
      varyantDiv.innerHTML =
        '<div class="fs-modal-secenek-blok">' +
          '<span class="fs-modal-secenek-etiket">Beden / Paket Seçimi</span>' +
          '<div class="fs-beden-secenekler" id="fsModalBedenListesi"></div>' +
        "</div>" +
        '<div class="fs-modal-secenek-blok mb-2">' +
          '<span class="fs-modal-secenek-etiket">Sipariş Adedi</span>' +
          '<div class="fs-modal-adet-satir">' +
            '<div class="fs-modal-adet-kutu">' +
              '<button type="button" id="fsModalAdetAzalt" aria-label="Azalt">-</button>' +
              '<span id="fsModalAdetDeger">1</span>' +
              '<button type="button" id="fsModalAdetArtir" aria-label="Artır">+</button>' +
            "</div>" +
            '<small class="text-secondary">Kulüp stoklarından aynı gün sevkiyat</small>' +
          "</div>" +
        "</div>";
      urunModalIcerik.insertBefore(varyantDiv, urunModalSepetBtn);
    }

    document.addEventListener("click", function (e) {
      const incele = e.target.closest(".fs-hizli-incele");
      if (incele) {
        const kart = incele.closest(".fs-urun-kart");
        const adEl = kart ? kart.querySelector(".fs-urun-ad") : null;
        const ad = adEl ? adEl.textContent.trim() : "";
        const bedenler = URUN_BEDEN_HARITASI[ad] || ["Standart Pro"];
        modalAdet = 1;
        const adetSpan = document.getElementById("fsModalAdetDeger");
        if (adetSpan) adetSpan.textContent = "1";

        const bedenKutu = document.getElementById("fsModalBedenListesi");
        if (bedenKutu) {
          bedenKutu.innerHTML = bedenler
            .map(function (b, i) {
              return (
                '<button type="button" class="fs-beden-hap' +
                (i === 0 ? " fs-aktif" : "") +
                '" data-beden-sec="' + guvenliMetin(b) + '">' +
                guvenliMetin(b) +
                "</button>"
              );
            })
            .join("");
        }
      }

      const bedenBtn = e.target.closest("[data-beden-sec]");
      if (bedenBtn) {
        document.querySelectorAll("[data-beden-sec]").forEach(function (b) { b.classList.remove("fs-aktif"); });
        bedenBtn.classList.add("fs-aktif");
        return;
      }

      if (e.target.closest("#fsModalAdetArtir")) {
        modalAdet = Math.min(25, modalAdet + 1);
        const s = document.getElementById("fsModalAdetDeger");
        if (s) s.textContent = String(modalAdet);
        return;
      }

      if (e.target.closest("#fsModalAdetAzalt")) {
        modalAdet = Math.max(1, modalAdet - 1);
        const s = document.getElementById("fsModalAdetDeger");
        if (s) s.textContent = String(modalAdet);
      }
    });

    if (urunModalSepetBtn) {
      urunModalSepetBtn.addEventListener("click", function () {
        if (modalAdet > 1) {
          const hedefAd = urunModalSepetBtn.getAttribute("data-modal-urun-ad");
          if (typeof window.fsSepetVerisiniOku === "function" && typeof window.fsSepetiGuncelle === "function") {
            setTimeout(function () {
              sepetUrunler = window.fsSepetVerisiniOku();
              const kalem = sepetUrunler.find(function (u) { return u.ad === hedefAd; });
              if (kalem) {
                kalem.adet += modalAdet - 1;
                window.fsSepetiGuncelle();
                miniSepetCiz();
              }
            }, 30);
          }
        }
      });
    }

    const hesabimSayfasiMi = Boolean(document.getElementById("fsProfilSepetListe"));
    if (!hesabimSayfasiMi && !document.getElementById("fsMiniSepetCekmece")) {
      document.body.insertAdjacentHTML(
        "beforeend",
        '<div class="fs-sepet-perde" id="fsSepetPerde" aria-hidden="true"></div>' +
        '<aside class="fs-mini-sepet-cekmece" id="fsMiniSepetCekmece" aria-label="Hızlı Sepet Çekmecesi">' +
          '<div class="fs-cekmece-ust">' +
            '<h3><i class="fa-solid fa-bag-shopping text-danger"></i> Kulüp Ekipman Sepeti</h3>' +
            '<button type="button" class="fs-modal-kapat" id="fsCekmeceKapatBtn" aria-label="Kapat">' +
              '<i class="fa-solid fa-xmark"></i>' +
            "</button>" +
          "</div>" +
          '<div class="fs-cekmece-govde" id="fsCekmeceUrunListesi"></div>' +
          '<div class="fs-cekmece-alt">' +
            '<div class="fs-kargo-bar-kutu">' +
              '<i class="fa-solid fa-truck-fast text-success"></i>' +
              "<span>CRS Kulüp Tedarik Güvencesiyle <strong>Ücretsiz Kargo</strong></span>" +
            "</div>" +
            '<div class="d-flex justify-content-between align-items-center mb-3">' +
              '<span class="text-secondary small fw-semibold">Toplam Tutar (<span id="fsCekmeceAdet">0</span> Ürün)</span>' +
              '<strong class="text-white fs-5" id="fsCekmeceToplam">0 TL</strong>' +
            "</div>" +
            '<a href="hesabim.html#sepetim" class="fs-btn-ana w-100 py-3" id="fsCekmeceTamamlaLink">' +
              '<i class="fa-solid fa-arrow-right-to-bracket"></i> Siparişi Tamamla &amp; Sepete Git' +
            "</a>" +
          "</div>" +
        "</aside>"
      );
    }

    function miniSepetAc() {
      const perde = document.getElementById("fsSepetPerde");
      const cekmece = document.getElementById("fsMiniSepetCekmece");
      if (!perde || !cekmece) return;
      miniSepetCiz();
      perde.classList.add("fs-acik");
      cekmece.classList.add("fs-acik");
    }

    function miniSepetKapat() {
      const perde = document.getElementById("fsSepetPerde");
      const cekmece = document.getElementById("fsMiniSepetCekmece");
      if (perde) perde.classList.remove("fs-acik");
      if (cekmece) cekmece.classList.remove("fs-acik");
    }

    function miniSepetCiz() {
      const listeEl = document.getElementById("fsCekmeceUrunListesi");
      const adetEl = document.getElementById("fsCekmeceAdet");
      const toplamEl = document.getElementById("fsCekmeceToplam");
      const tamamlaLink = document.getElementById("fsCekmeceTamamlaLink");
      if (!listeEl) return;

      const urunler = typeof window.fsSepetVerisiniOku === "function" ? window.fsSepetVerisiniOku() : [];
      let aktifKullanici = null;
      try {
        aktifKullanici = JSON.parse(localStorage.getItem("fsAktifKullanici") || "null");
      } catch (err) {
        aktifKullanici = null;
      }
      if (tamamlaLink) tamamlaLink.setAttribute("href", aktifKullanici ? "hesabim.html#sepetim" : "giris.html");

      let toplamAdet = 0;
      let toplamTutar = 0;
      urunler.forEach(function (u) {
        toplamAdet += u.adet;
        toplamTutar += u.fiyat * u.adet;
      });

      if (adetEl) adetEl.textContent = String(toplamAdet);
      if (toplamEl) toplamEl.textContent = toplamTutar.toLocaleString("tr-TR") + " TL";

      if (urunler.length === 0) {
        listeEl.innerHTML =
          '<div class="fs-cekmece-bos">' +
            '<i class="fa-solid fa-cart-plus"></i>' +
            '<strong class="text-white d-block mb-1">Sepetiniz Henüz Boş</strong>' +
            '<p class="small m-0">Pinterest ürün vitrininden FIFA onaylı top, GPS yelek veya antrenman ekipmanı ekleyebilirsiniz.</p>' +
          "</div>";
        return;
      }

      listeEl.innerHTML = urunler
        .map(function (u, idx) {
          return (
            '<div class="fs-cekmece-urun">' +
              '<img src="' + guvenliMetin(u.gorsel) + '" alt="' + guvenliMetin(u.ad) + '">' +
              '<div class="fs-cekmece-urun-bilgi">' +
                "<strong>" + guvenliMetin(u.ad) + "</strong>" +
                "<span>" + (u.fiyat * u.adet).toLocaleString("tr-TR") + " TL</span>" +
              "</div>" +
              '<div class="fs-adet-kontrol">' +
                '<button type="button" class="fs-adet-btn" data-cekmece-azalt="' + idx + '">-</button>' +
                "<span>" + u.adet + "</span>" +
                '<button type="button" class="fs-adet-btn" data-cekmece-artir="' + idx + '">+</button>' +
              "</div>" +
              '<button type="button" class="fs-sepet-sil-btn" data-cekmece-sil="' + idx + '" aria-label="Sil">' +
                '<i class="fa-solid fa-trash"></i>' +
              "</button>" +
            "</div>"
          );
        })
        .join("");
    }

    function sepetSayacZiplat() {
      const sayac = document.getElementById("fsSepetSayac");
      if (!sayac) return;
      sayac.classList.remove("fs-zipla");
      void sayac.offsetWidth;
      sayac.classList.add("fs-zipla");
    }

    const ustSepetLink = document.getElementById("fsUstSepetLink");
    if (ustSepetLink && !hesabimSayfasiMi) {
      ustSepetLink.addEventListener("click", function (e) {
        e.preventDefault();
        miniSepetAc();
      });
    }

    document.addEventListener("click", function (e) {
      if (e.target.closest(".fs-sepete-ekle-btn")) {
        setTimeout(function () {
          sepetSayacZiplat();
          miniSepetCiz();
        }, 40);
      }

      if (e.target.closest("#fsCekmeceKapatBtn") || e.target.id === "fsSepetPerde") {
        miniSepetKapat();
        return;
      }

      const cArtir = e.target.closest("[data-cekmece-artir]");
      if (cArtir && typeof window.fsSepetiGuncelle === "function") {
        const idx = parseInt(cArtir.getAttribute("data-cekmece-artir"), 10);
        sepetUrunler = window.fsSepetVerisiniOku();
        if (sepetUrunler[idx]) {
          sepetUrunler[idx].adet += 1;
          window.fsSepetiGuncelle();
          miniSepetCiz();
          sepetSayacZiplat();
        }
        return;
      }

      const cAzalt = e.target.closest("[data-cekmece-azalt]");
      if (cAzalt && typeof window.fsSepetiGuncelle === "function") {
        const idx = parseInt(cAzalt.getAttribute("data-cekmece-azalt"), 10);
        sepetUrunler = window.fsSepetVerisiniOku();
        if (sepetUrunler[idx]) {
          if (sepetUrunler[idx].adet > 1) sepetUrunler[idx].adet -= 1;
          else sepetUrunler.splice(idx, 1);
          window.fsSepetiGuncelle();
          miniSepetCiz();
        }
        return;
      }

      const cSil = e.target.closest("[data-cekmece-sil]");
      if (cSil && typeof window.fsSepetiGuncelle === "function") {
        const idx = parseInt(cSil.getAttribute("data-cekmece-sil"), 10);
        sepetUrunler = window.fsSepetVerisiniOku();
        if (sepetUrunler[idx]) {
          sepetUrunler.splice(idx, 1);
          window.fsSepetiGuncelle();
          miniSepetCiz();
        }
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        miniSepetKapat();
        if (typeof window.fsModalKapat === "function") {
          window.fsModalKapat("fsKarsilastirModal");
          window.fsModalKapat("fsMakaleRaporModal");
          window.fsModalKapat("fsArsivDetayModal");
        }
      }
    });

    miniSepetCiz();
  });
})();
