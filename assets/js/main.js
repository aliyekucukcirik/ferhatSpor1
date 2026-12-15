/* ==========================================================================
   FERHAT SPOR - ETKİLEŞİM VE ANİMASYON MOTORU (main.js)
   Tüm sayfalar (index, mac-arsivi, magaza, giris, kayit, hesabim) ile uyumlu
   ========================================================================== */

function fsHtmlKacis(metin) {
  const div = document.createElement("div");
  div.textContent = String(metin || "");
  return div.innerHTML;
}

function fsBildirimGoster(mesaj, tur) {
  const kapsayici = document.getElementById("fsToastKapsayici");
  if (!kapsayici) return;

  const bildirim = document.createElement("div");
  bildirim.className = "fs-toast-bildirim";
  const ikon = tur === "uyari" ? "fa-circle-exclamation text-warning" : "fa-circle-check text-success";
  bildirim.innerHTML = '<i class="fa-solid ' + ikon + '"></i><span>' + fsHtmlKacis(mesaj) + "</span>";
  kapsayici.appendChild(bildirim);

  setTimeout(function () {
    bildirim.style.opacity = "0";
    bildirim.style.transform = "translateY(8px)";
    bildirim.style.transition = "all 0.25s ease";
    setTimeout(function () {
      if (bildirim.parentNode) bildirim.parentNode.removeChild(bildirim);
    }, 260);
  }, 2800);
}

// Sepet verisini localStorage'dan güvenli okuma
function fsSepetVerisiniOku() {
  try {
    const ham = JSON.parse(localStorage.getItem("fsSepetUrunler") || "[]");
    if (!Array.isArray(ham)) return [];
    return ham
      .filter(function (u) {
        return u && typeof u.ad === "string" && u.ad.trim() !== "";
      })
      .map(function (u) {
        return {
          ad: u.ad.trim(),
          fiyat: Math.max(0, parseInt(u.fiyat, 10) || 0),
          gorsel: u.gorsel || "assets/img/urun-mac-topu.jpg",
          adet: Math.max(1, parseInt(u.adet, 10) || 1)
        };
      });
  } catch (err) {
    return [];
  }
}

let sepetUrunler = fsSepetVerisiniOku();

function fsSepetiGuncelle() {
  localStorage.setItem("fsSepetUrunler", JSON.stringify(sepetUrunler));

  let toplamAdet = 0;
  let toplamTutar = 0;
  sepetUrunler.forEach(function (item) {
    const adet = parseInt(item.adet, 10) || 0;
    const fiyat = parseInt(item.fiyat, 10) || 0;
    toplamAdet += adet;
    toplamTutar += fiyat * adet;
  });

  const sepetSayac = document.getElementById("fsSepetSayac");
  const profilSepetAdet = document.getElementById("fsProfilSepetAdet");
  const profilSepetToplam = document.getElementById("fsProfilSepetToplam");
  const profilSepetListe = document.getElementById("fsProfilSepetListe");

  if (sepetSayac) sepetSayac.textContent = String(toplamAdet);
  if (profilSepetAdet) profilSepetAdet.textContent = toplamAdet + " Adet";
  if (profilSepetToplam) profilSepetToplam.textContent = toplamTutar.toLocaleString("tr-TR") + " TL";

  if (profilSepetListe) {
    if (sepetUrunler.length === 0) {
      profilSepetListe.innerHTML =
        '<p class="text-secondary m-0">Sepetinizde henüz ürün bulunmuyor. Takım Mağazasından ekipman ekleyebilirsiniz.</p>';
    } else {
      profilSepetListe.innerHTML = sepetUrunler
        .map(function (item, index) {
          const satirTutar = (item.fiyat * item.adet).toLocaleString("tr-TR") + " TL";
          return (
            '<div class="fs-sepet-satir">' +
              '<div class="fs-sepet-urun-sol">' +
                '<img src="' + fsHtmlKacis(item.gorsel) + '" alt="' + fsHtmlKacis(item.ad) + '" class="fs-sepet-urun-resim">' +
                '<div>' +
                  '<strong>' + fsHtmlKacis(item.ad) + '</strong>' +
                  '<span class="fs-sepet-birim-fiyat">Birim Fiyat: ' + item.fiyat.toLocaleString("tr-TR") + ' TL</span>' +
                '</div>' +
              '</div>' +
              '<div class="fs-sepet-urun-sag">' +
                '<div class="fs-adet-kontrol">' +
                  '<button type="button" class="fs-adet-btn" data-sepet-azalt="' + index + '">-</button>' +
                  '<span>' + item.adet + '</span>' +
                  '<button type="button" class="fs-adet-btn" data-sepet-artir="' + index + '">+</button>' +
                '</div>' +
                '<span class="fs-satir-toplam">' + satirTutar + '</span>' +
                '<button type="button" class="fs-sepet-sil-btn" data-sepet-sil="' + index + '" aria-label="Sil">' +
                  '<i class="fa-solid fa-trash"></i>' +
                '</button>' +
              '</div>' +
            '</div>'
          );
        })
        .join("");
    }
  }
}

/* ==========================================================================
   Yükleme Ekranı (Preloader) Kapatma
   ========================================================================== */
function fsYuklemeKapat() {
  const yuklemeEkrani = document.getElementById("fsYuklemeEkrani");
  if (yuklemeEkrani && !yuklemeEkrani.classList.contains("fs-gizli")) {
    yuklemeEkrani.classList.add("fs-gizli");
  }
}

window.addEventListener("load", function () {
  setTimeout(fsYuklemeKapat, 180);
});

document.addEventListener("DOMContentLoaded", function () {
  setTimeout(fsYuklemeKapat, 550);
  // 0. Site İçeriğine Özel Taktik Futbol Nişangah İmleci (Masaüstü)
  const ozelImlec = document.getElementById("fsOzelImlec");
  const imlecNisangah = document.getElementById("fsImlecNisangah");
  const imlecMerkez = document.getElementById("fsImlecMerkez");
  const masaustuImlecUygun =
    window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (ozelImlec && imlecNisangah && imlecMerkez && masaustuImlecUygun) {
    let hedefX = window.innerWidth / 2;
    let hedefY = window.innerHeight / 2;
    let mevcutX = hedefX;
    let mevcutY = hedefY;
    let imlecGorunur = false;

    document.addEventListener("mousemove", function (e) {
      hedefX = e.clientX;
      hedefY = e.clientY;
      imlecMerkez.style.transform = "translate3d(" + hedefX + "px, " + hedefY + "px, 0)";
      if (!imlecGorunur) {
        imlecGorunur = true;
        ozelImlec.classList.add("fs-imlec-hazir");
        document.body.classList.add("fs-ozel-imlec-aktif");
      }
      const etkilesimli = e.target.closest(
        "a, button, .fs-urun-kart, .fs-oyuncu-kart, .fs-rapor-kart, .fs-hizli-incele, .fs-taktik-nokta"
      );
      ozelImlec.classList.toggle("fs-imlec-aktif", Boolean(etkilesimli));
    });

    document.addEventListener("mouseleave", function () {
      ozelImlec.classList.remove("fs-imlec-hazir");
      imlecGorunur = false;
    });

    document.addEventListener("mousedown", function () {
      ozelImlec.classList.add("fs-imlec-tikla");
    });

    document.addEventListener("mouseup", function () {
      ozelImlec.classList.remove("fs-imlec-tikla");
    });

    (function imlecDongu() {
      mevcutX += (hedefX - mevcutX) * 0.18;
      mevcutY += (hedefY - mevcutY) * 0.18;
      imlecNisangah.style.transform = "translate3d(" + mevcutX.toFixed(1) + "px, " + mevcutY.toFixed(1) + "px, 0)";
      requestAnimationFrame(imlecDongu);
    })();
  }

  // 1. Üst menü gölgesi, kaydırma ilerleme çubuğu & Yukarı çık butonu
  const ustMenu = document.getElementById("fsUstMenu");
  const yukariBtn = document.getElementById("fsYukariCikBtn");
  const kaydirmaCubugu = document.getElementById("fsKaydirmaCubugu");

  function fsKaydirmaGuncelle() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (ustMenu) {
      ustMenu.classList.toggle("fs-kaydirildi", scrollY > 10);
    }
    if (yukariBtn) {
      yukariBtn.classList.toggle("fs-goster", scrollY > 420);
    }
    if (kaydirmaCubugu) {
      const toplamYukseklik = document.documentElement.scrollHeight - window.innerHeight;
      const oran = toplamYukseklik > 0 ? Math.min(100, Math.max(0, (scrollY / toplamYukseklik) * 100)) : 0;
      kaydirmaCubugu.style.width = oran.toFixed(1) + "%";
    }
  }

  window.addEventListener("scroll", fsKaydirmaGuncelle, { passive: true });
  fsKaydirmaGuncelle();

  if (yukariBtn) {
    yukariBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 2. Mobil menü açma/kapatma (link tıklanınca otomatik kapanır)
  const mobilBtn = document.getElementById("fsMobilBtn");
  const mobilMenu = document.getElementById("fsMobilMenu");
  if (mobilBtn && mobilMenu) {
    mobilBtn.addEventListener("click", function () {
      mobilMenu.classList.toggle("fs-acik");
    });
    mobilMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobilMenu.classList.remove("fs-acik");
      });
    });
  }

  // 3. Hero Canlı Geri Sayım Sayacı
  const gunEl = document.getElementById("fsSayacGun");
  const saatEl = document.getElementById("fsSayacSaat");
  const dakikaEl = document.getElementById("fsSayacDakika");
  const saniyeEl = document.getElementById("fsSayacSaniye");

  if (gunEl && saatEl && dakikaEl && saniyeEl) {
    let toplamSaniye = 3 * 86400 + 14 * 3600 + 28 * 60 + 45;
    setInterval(function () {
      if (toplamSaniye <= 0) toplamSaniye = 3 * 86400;
      toplamSaniye -= 1;

      const g = Math.floor(toplamSaniye / 86400);
      const s = Math.floor((toplamSaniye % 86400) / 3600);
      const d = Math.floor((toplamSaniye % 3600) / 60);
      const sn = toplamSaniye % 60;

      gunEl.textContent = String(g).padStart(2, "0");
      saatEl.textContent = String(s).padStart(2, "0");
      dakikaEl.textContent = String(d).padStart(2, "0");
      saniyeEl.textContent = String(sn).padStart(2, "0");
    }, 1000);
  }

  // 4. Transfermarkt Oyuncu Mevki Filtreleme
  const mevkiButonlar = document.querySelectorAll("[data-mevki-filtre]");
  const oyuncuKartlar = document.querySelectorAll("#fsOyuncuKartListesi [data-mevki]");
  if (mevkiButonlar.length > 0 && oyuncuKartlar.length > 0) {
    mevkiButonlar.forEach(function (btn) {
      btn.addEventListener("click", function () {
        mevkiButonlar.forEach(function (b) { b.classList.remove("fs-aktif"); });
        btn.classList.add("fs-aktif");

        const secilen = btn.getAttribute("data-mevki-filtre");
        oyuncuKartlar.forEach(function (kart) {
          const goster = secilen === "tumu" || kart.getAttribute("data-mevki") === secilen;
          kart.style.display = goster ? "" : "none";
          if (goster) kart.classList.add("fs-gorundu");
        });
      });
    });
  }

  // 5. Maç Arşivi Turnuva Filtreleme
  const arsivButonlar = document.querySelectorAll("[data-arsiv-filtre]");
  const arsivKartlar = document.querySelectorAll("#fsArsivKartListesi [data-turnuva]");
  if (arsivButonlar.length > 0 && arsivKartlar.length > 0) {
    arsivButonlar.forEach(function (btn) {
      btn.addEventListener("click", function () {
        arsivButonlar.forEach(function (b) { b.classList.remove("fs-aktif"); });
        btn.classList.add("fs-aktif");
        const secilen = btn.getAttribute("data-arsiv-filtre");
        arsivKartlar.forEach(function (kart) {
          const goster = secilen === "tumu" || kart.getAttribute("data-turnuva") === secilen;
          kart.style.display = goster ? "" : "none";
          if (goster) kart.classList.add("fs-gorundu");
        });
      });
    });
  }

  // 6. Mağaza Kategori Filtreleme & Fiyat Sıralama
  const magazaButonlar = document.querySelectorAll("[data-urun-filtre]");
  const magazaIzgara = document.getElementById("fsMagazaUrunIzgara");
  const magazaSirala = document.getElementById("fsMagazaSirala");

  if (magazaButonlar.length > 0 && magazaIzgara) {
    magazaButonlar.forEach(function (btn) {
      btn.addEventListener("click", function () {
        magazaButonlar.forEach(function (b) { b.classList.remove("fs-aktif"); });
        btn.classList.add("fs-aktif");
        const secilen = btn.getAttribute("data-urun-filtre");
        magazaIzgara.querySelectorAll("[data-urun-kategori]").forEach(function (kart) {
          const goster = secilen === "tumu" || kart.getAttribute("data-urun-kategori") === secilen;
          kart.style.display = goster ? "" : "none";
          if (goster) kart.classList.add("fs-gorundu");
        });
      });
    });
  }

  if (magazaSirala && magazaIzgara) {
    const orijinalSira = Array.from(magazaIzgara.children);
    magazaSirala.addEventListener("change", function () {
      const mod = magazaSirala.value;
      const ogeler = Array.from(magazaIzgara.children);
      if (mod === "varsayilan") {
        orijinalSira.forEach(function (el) { magazaIzgara.appendChild(el); });
      } else {
        ogeler.sort(function (a, b) {
          const fa = parseInt(a.getAttribute("data-fiyat"), 10) || 0;
          const fb = parseInt(b.getAttribute("data-fiyat"), 10) || 0;
          return mod === "artan" ? fa - fb : fb - fa;
        });
        ogeler.forEach(function (el) { magazaIzgara.appendChild(el); });
      }
    });
  }

  // 7. İnteraktif 4-3-3 Taktik Saha Bölge Seçimi
  const taktikNoktalar = document.querySelectorAll("[data-bolge-ozet]");
  const taktikOzetMetin = document.getElementById("fsTaktikOzetMetin");
  if (taktikNoktalar.length > 0 && taktikOzetMetin) {
    taktikNoktalar.forEach(function (nokta) {
      nokta.addEventListener("click", function () {
        taktikNoktalar.forEach(function (n) { n.classList.remove("fs-aktif"); });
        nokta.classList.add("fs-aktif");
        taktikOzetMetin.textContent = nokta.getAttribute("data-bolge-ozet") || "";
      });
    });
  }

  // 8. Üst Menü Canlı Arama Önerileri
  const aramaInput = document.getElementById("fsUstAramaInput");
  const aramaSonucKutu = document.getElementById("fsAramaSonucKutu");
  const aramaForm = document.getElementById("fsUstAramaForm");
  const anaSayfadaMi = !window.location.pathname.match(/(mac-arsivi|magaza|giris|kayit|hesabim)\.html$/);
  const linkOnEk = anaSayfadaMi ? "" : "index.html";

  const aramaVerileri = [
    { ad: "Kerem Yılmaz (Scout & xG)", link: linkOnEk + "#oyuncu-vitrin", tur: "Oyuncu" },
    { ad: "Arda Keskin (Orta Saha Analizi)", link: linkOnEk + "#oyuncu-vitrin", tur: "Oyuncu" },
    { ad: "Burak Demirtaş (Kanat & Sprint)", link: linkOnEk + "#oyuncu-vitrin", tur: "Oyuncu" },
    { ad: "Hakan Çelik (Defans & Hava Topu)", link: linkOnEk + "#oyuncu-vitrin", tur: "Oyuncu" },
    { ad: "Mert Aydın (Kaleci & Kurtarış)", link: linkOnEk + "#oyuncu-vitrin", tur: "Oyuncu" },
    { ad: "Anadolu Gücü vs Karadeniz SK", link: "mac-arsivi.html", tur: "Maç" },
    { ad: "Başkent SK vs Marmara FK", link: linkOnEk + "#lig-tablosu", tur: "Canlı Maç" },
    { ad: "CRS Analiz & Taktik Paneli", link: linkOnEk + "#analiz-paneli", tur: "Analiz" },
    { ad: "GPS Performans Takip Yeleği", link: "magaza.html", tur: "Mağaza" },
    { ad: "Ferhat Pro FIFA Maç Topu", link: "magaza.html", tur: "Mağaza" },
    { ad: "Ferhat Pro Karbon Krampon", link: "magaza.html", tur: "Mağaza" },
    { ad: "Pro Grip Kaleci Eldiveni", link: "magaza.html", tur: "Mağaza" }
  ];

  if (aramaInput && aramaSonucKutu) {
    aramaInput.addEventListener("input", function () {
      const aranan = aramaInput.value.trim().toLowerCase();
      if (aranan.length < 2) {
        aramaSonucKutu.classList.remove("fs-acik");
        aramaSonucKutu.innerHTML = "";
        return;
      }

      const eslesenler = aramaVerileri.filter(function (v) {
        return v.ad.toLowerCase().includes(aranan) || v.tur.toLowerCase().includes(aranan);
      });

      if (eslesenler.length === 0) {
        aramaSonucKutu.innerHTML = '<div class="p-3 text-secondary small">Sonuç bulunamadı.</div>';
      } else {
        aramaSonucKutu.innerHTML = eslesenler
          .map(function (v) {
            return (
              '<a href="' + fsHtmlKacis(v.link) + '" class="fs-arama-sonuc-oge">' +
                "<span>" + fsHtmlKacis(v.ad) + "</span>" +
                '<span class="badge bg-danger">' + fsHtmlKacis(v.tur) + "</span>" +
              "</a>"
            );
          })
          .join("");
      }
      aramaSonucKutu.classList.add("fs-acik");
    });

    if (aramaForm) {
      aramaForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const ilkSonuc = aramaSonucKutu.querySelector("a.fs-arama-sonuc-oge");
        if (ilkSonuc) {
          window.location.href = ilkSonuc.getAttribute("href");
          aramaSonucKutu.classList.remove("fs-acik");
        }
      });
    }

    document.addEventListener("click", function (e) {
      if (!e.target.closest("#fsUstAramaForm")) {
        aramaSonucKutu.classList.remove("fs-acik");
      }
    });
  }

  // 9. Görünüm Kaydırma Animasyonları, KPI Sayaç & İlerleme Çubuğu Dolumu
  function fsSayacCanlandir(el) {
    const hedef = parseInt(el.getAttribute("data-sayac-hedef"), 10);
    if (isNaN(hedef) || el.dataset.sayacTamam) return;
    el.dataset.sayacTamam = "1";
    const onEk = el.getAttribute("data-sayac-on") || "";
    const sonEk = el.getAttribute("data-sayac-ek") || "";
    const baslangic = performance.now();
    const sure = 1000;

    function adim(zaman) {
      const oran = Math.min(1, (zaman - baslangic) / sure);
      const kolaylik = 1 - Math.pow(1 - oran, 3);
      const deger = Math.round(hedef * kolaylik);
      el.textContent = onEk + deger + sonEk;
      if (oran < 1) {
        requestAnimationFrame(adim);
      } else {
        el.textContent = onEk + hedef + sonEk;
      }
    }
    requestAnimationFrame(adim);
  }

  function fsCubuklariCanlandir(kapsam) {
    kapsam.querySelectorAll("[data-hedef-genislik]").forEach(function (bar) {
      bar.style.width = bar.getAttribute("data-hedef-genislik");
    });
    kapsam.querySelectorAll("[data-sayac-hedef]").forEach(fsSayacCanlandir);
  }

  const animasyonluOgeler = document.querySelectorAll(".fs-gorunum-animasyon");
  if ("IntersectionObserver" in window && animasyonluOgeler.length > 0) {
    const gozlemci = new IntersectionObserver(
      function (girdiler) {
        girdiler.forEach(function (girdi) {
          if (girdi.isIntersecting) {
            girdi.target.classList.add("fs-gorundu");
            fsCubuklariCanlandir(girdi.target);
            gozlemci.unobserve(girdi.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    animasyonluOgeler.forEach(function (oge) {
      gozlemci.observe(oge);
    });
  } else {
    animasyonluOgeler.forEach(function (oge) {
      oge.classList.add("fs-gorundu");
      fsCubuklariCanlandir(oge);
    });
  }

  // 10. Oturum Durumu ve Üst Menü Görünümü
  let aktifKullanici = null;
  try {
    aktifKullanici = JSON.parse(localStorage.getItem("fsAktifKullanici") || "null");
  } catch (err) {
    aktifKullanici = null;
  }

  if (document.body.getAttribute("data-sayfa-koruma") === "giris-gerekli" && !aktifKullanici) {
    window.location.href = "giris.html";
    return;
  }

  const misafirAlan = document.getElementById("fsMisafirAlan");
  const profilAlan = document.getElementById("fsProfilAlan");
  const ustSepetLink = document.getElementById("fsUstSepetLink");
  const ustKullaniciAd = document.getElementById("fsUstKullaniciAd");
  const mobilGirisLink = document.getElementById("fsMobilGirisLink");
  const mobilKayitLink = document.getElementById("fsMobilKayitLink");
  const mobilProfilLink = document.getElementById("fsMobilProfilLink");

  if (aktifKullanici && aktifKullanici.adSoyad) {
    if (misafirAlan) {
      misafirAlan.classList.add("d-none");
      misafirAlan.style.setProperty("display", "none", "important");
    }
    if (profilAlan) {
      profilAlan.classList.remove("d-none");
      profilAlan.style.setProperty("display", "inline-flex", "important");
    }
    if (ustKullaniciAd) ustKullaniciAd.textContent = aktifKullanici.adSoyad;
    if (ustSepetLink) ustSepetLink.setAttribute("href", "hesabim.html#sepetim");
    if (mobilGirisLink) mobilGirisLink.classList.add("d-none");
    if (mobilKayitLink) mobilKayitLink.classList.add("d-none");
    if (mobilProfilLink) mobilProfilLink.classList.remove("d-none");

    const profilAd = document.getElementById("fsProfilAd");
    const profilKulup = document.getElementById("fsProfilKulup");
    const profilEmail = document.getElementById("fsProfilEmail");
    if (profilAd) profilAd.textContent = aktifKullanici.adSoyad;
    if (profilKulup) profilKulup.textContent = aktifKullanici.kulup || "Ferhat Spor Platform Üyesi";
    if (profilEmail) profilEmail.textContent = aktifKullanici.email || "";
  } else {
    if (misafirAlan) {
      misafirAlan.classList.remove("d-none");
      misafirAlan.style.removeProperty("display");
    }
    if (profilAlan) {
      profilAlan.classList.add("d-none");
      profilAlan.style.setProperty("display", "none", "important");
    }
    if (ustSepetLink) ustSepetLink.setAttribute("href", "giris.html");
  }

  fsSepetiGuncelle();

  // 11. Kayıt Ol Formu (kayit.html)
  const kayitForm = document.getElementById("fsKayitForm");
  if (kayitForm) {
    kayitForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const ad = document.getElementById("fsKayitAd").value.trim();
      const soyad = document.getElementById("fsKayitSoyad").value.trim();
      const kulup = document.getElementById("fsKayitKulup").value.trim();
      const email = document.getElementById("fsKayitEmail").value.trim();
      const sifre = document.getElementById("fsKayitSifre").value;
      const sifreTekrar = document.getElementById("fsKayitSifreTekrar").value;

      if (sifre !== sifreTekrar) {
        fsBildirimGoster("Girdiğiniz şifreler eşleşmiyor!", "uyari");
        return;
      }

      const kullanici = {
        adSoyad: ad + " " + soyad,
        kulup: kulup,
        email: email
      };

      localStorage.setItem("fsKayitliKullanici", JSON.stringify(kullanici));
      localStorage.setItem("fsAktifKullanici", JSON.stringify(kullanici));
      window.location.href = "hesabim.html";
    });
  }

  // 12. Giriş Yap Formu (giris.html)
  const girisForm = document.getElementById("fsGirisForm");
  if (girisForm) {
    girisForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("fsGirisEmail").value.trim();
      let kayitli = null;
      try {
        kayitli = JSON.parse(localStorage.getItem("fsKayitliKullanici") || "null");
      } catch (err) {
        kayitli = null;
      }

      const kullanici = kayitli && kayitli.email === email
        ? kayitli
        : {
            adSoyad: email.split("@")[0].toUpperCase(),
            kulup: "Ferhat Spor Platform Üyesi",
            email: email
          };

      localStorage.setItem("fsAktifKullanici", JSON.stringify(kullanici));
      window.location.href = "hesabim.html";
    });
  }

  // 13. Bülten & Demo Başvuru Formları
  const bultenForm = document.getElementById("fsBultenForm");
  if (bultenForm) {
    bultenForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const input = bultenForm.querySelector("input");
      if (input && input.value.trim() !== "") {
        fsBildirimGoster("Bülten aboneliğiniz alındı: " + input.value.trim());
        input.value = "";
      }
    });
  }

  const demoForm = document.getElementById("fsDemoForm");
  if (demoForm) {
    demoForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const kulup = document.getElementById("fsDemoKulup").value.trim();
      const paket = document.getElementById("fsDemoPaket").value;
      fsBildirimGoster(kulup + " için '" + paket + "' demo talebiniz alındı!");
      demoForm.reset();
    });
  }
});

/* ==========================================================================
   Stadyum, Scout & Örnek Rapor Modalları Verileri
   ========================================================================== */
const stadyumVerileri = {
  olimpiyat: {
    macBilgi: "SÜPER LİG • 14. HAFTA CANLI ANALİZ MAÇI",
    baslik: "Atatürk Olimpiyat Stadyumu",
    adres: "Ziya Gökalp Mah., Olimpiyat Bulvarı, 34490 Başakşehir / İstanbul",
    haritaUrl: "https://maps.google.com/maps?q=Atat%C3%BCrk%20Olimpiyat%20Stadyumu%20%C4%B0stanbul&t=&z=15&ie=UTF8&iwloc=&output=embed",
    yolTarifiUrl: "https://www.google.com/maps/search/?api=1&query=Atat%C3%BCrk+Olimpiyat+Stadyumu+%C4%B0stanbul",
    ulasim: "M3 Olimpiyat Metro İstasyonu (3 dk yürüme) • P1-P4 Otopark",
    giris: "Batı VIP & Basın / Scout Kapısı (B-2 Noktası)",
    zemin: "Doğal Çim • 105m x 68m (FIFA Standart)",
    kapasite: "74.753 Seyirci • 14°C Açık / Kuru Zemin"
  },
  eryaman: {
    macBilgi: "SÜPER LİG • 13. HAFTA TAMAMLANAN MAÇ (3 - 1)",
    baslik: "Eryaman Stadyumu",
    adres: "Tunahan Mah., Dumlupınar 30 Ağustos Cad., 06794 Etimesgut / Ankara",
    haritaUrl: "https://maps.google.com/maps?q=Eryaman%20Stadyumu%20Ankara&t=&z=15&ie=UTF8&iwloc=&output=embed",
    yolTarifiUrl: "https://www.google.com/maps/search/?api=1&query=Eryaman+Stadyumu+Ankara",
    ulasim: "M1-M2-M3 Devlet Mahallesi Metro İstasyonu (6 dk yürüme)",
    giris: "Güney Akreditasyon & Analiz Ekibi Girişi",
    zemin: "Hibrit Çim • 105m x 68m",
    kapasite: "20.560 Seyirci • 11°C Parçalı Bulutlu"
  }
};

const fsScoutVerileri = {
  "Kerem Yılmaz": {
    mevki: "SANTRAFOR • 23 YAŞ • SAĞ AYAK",
    kulup: "Anadolu Gücü SK",
    logo: "assets/img/logo-anadolugucu.png",
    deger: "Piyasa Değeri: €4.80M (+%18 Sezon İçi Artış)",
    not: "Ceza sahası içi tek vuruş etkinliği ve savunma arkası sprint koşularıyla ligin en yüksek xG üreten forvetlerinden biri.",
    metrikler: [
      { etiket: "Beklenen Gol (xG/90)", deger: "0.74" },
      { etiket: "Maks. Sprint Hızı", deger: "34.4 km/s" },
      { etiket: "İsabetli Şut Oranı", deger: "%62" },
      { etiket: "CRS Genel Puanı", deger: "88 / 100" }
    ]
  },
  "Arda Keskin": {
    mevki: "MERKEZ ORTA SAHA • 21 YAŞ • SOL AYAK",
    kulup: "Anadolu Gücü SK",
    logo: "assets/img/logo-anadolugucu.png",
    deger: "Piyasa Değeri: €3.90M (+%24 Sezon İçi Artış)",
    not: "Baskı altında top saklama ve 3. bölgeye dikine kilit pas yüzdesiyle oyun kurulumunun ana motoru.",
    metrikler: [
      { etiket: "Pas İsabeti", deger: "%91" },
      { etiket: "Maç Başı Mesafe", deger: "11.8 km" },
      { etiket: "Kilit Pas (Sezon)", deger: "38" },
      { etiket: "CRS Genel Puanı", deger: "86 / 100" }
    ]
  },
  "Burak Demirtaş": {
    mevki: "SAĞ KANAT • 24 YAŞ • SAĞ AYAK",
    kulup: "Başkent SK",
    logo: "assets/img/logo-baskentsk.png",
    deger: "Piyasa Değeri: €3.40M (+%15 Sezon İçi Artış)",
    not: "Patlayıcı hızlanması ve 1v1 adam eksiltme becerisiyle geçiş hücumlarında savunma dengesini bozuyor.",
    metrikler: [
      { etiket: "Beklenen Asist (xA/90)", deger: "0.41" },
      { etiket: "Maks. Sprint Hızı", deger: "35.1 km/s" },
      { etiket: "Başarılı Dripling", deger: "%74" },
      { etiket: "CRS Genel Puanı", deger: "85 / 100" }
    ]
  },
  "Hakan Çelik": {
    mevki: "STOPER • 25 YAŞ • SAĞ AYAK",
    kulup: "Marmara FK",
    logo: "assets/img/logo-marmarafk.png",
    deger: "Piyasa Değeri: €2.95M (+%12 Sezon İçi Artış)",
    not: "Hava toplarındaki hakimiyeti ve geriden oyun kurma becerisiyle yüksek blok savunmasına uygun profil.",
    metrikler: [
      { etiket: "Hava Topu Kazanma", deger: "%82" },
      { etiket: "Top Kesme / 90", deger: "3.4" },
      { etiket: "Uzun Pas İsabeti", deger: "%78" },
      { etiket: "CRS Genel Puanı", deger: "84 / 100" }
    ]
  },
  "Caner Aksoy": {
    mevki: "OFANSİF ORTA SAHA • 22 YAŞ • SOL AYAK",
    kulup: "Ege Yıldızı SK",
    logo: "assets/img/logo-egeyıldızısk.png",
    deger: "Piyasa Değeri: €2.60M (+%20 Sezon İçi Artış)",
    not: "Duran top etkinliği ve ceza sahası dışından şut tehdidi ile kapalı savunmalara karşı kilit açıcı rol üstleniyor.",
    metrikler: [
      { etiket: "xG + xA / 90", deger: "0.62" },
      { etiket: "Maç Başı Şut", deger: "3.1" },
      { etiket: "Dikine Pas Oranı", deger: "%84" },
      { etiket: "CRS Genel Puanı", deger: "83 / 100" }
    ]
  },
  "Mert Aydın": {
    mevki: "KALECİ • 26 YAŞ • SAĞ AYAK",
    kulup: "Karadeniz SK",
    logo: "assets/img/logo-karadenizsk.png",
    deger: "Piyasa Değeri: €3.10M (+%14 Sezon İçi Artış)",
    not: "Yakın mesafe refleks kurtarışları ve +4.2 engellenen gol (PSxG) farkıyla ligin en formda kalecilerinden.",
    metrikler: [
      { etiket: "Kurtarış Yüzdesi", deger: "%81" },
      { etiket: "Engellenen Gol", deger: "+4.2" },
      { etiket: "Gol Yememe", deger: "6 Maç" },
      { etiket: "CRS Genel Puanı", deger: "85 / 100" }
    ]
  }
};

function fsModalKapat(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove("fs-modal-acik");
  modal.style.display = "none";
  modal.setAttribute("aria-hidden", "true");
}

function fsModalAc(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add("fs-modal-acik");
  modal.style.display = "flex";
  modal.setAttribute("aria-hidden", "false");
}

const fsUrunDetaylari = {
  "Ferhat Pro FIFA Maç Topu": {
    aciklama: "FIFA Quality Pro standartlarında üretilen, dikişsiz termal panel yapısına sahip profesyonel müsabaka topu.",
    ozellikler: [
      "FIFA Quality Pro Resmi Müsabaka Onaylı",
      "Sıfır su emilimi sağlayan mikro dokulu dış kaplama",
      "Yüksek aerodinamik denge ve hassas falso kontrolü"
    ]
  },
  "GPS Performans Takip Yeleği": {
    aciklama: "Maç ve antrenman sırasında oyuncuların toplam mesafe, sprint hızı, ısı haritası ve nabız verilerini CRS paneline aktaran akıllı yelek.",
    ozellikler: [
      "10 Hz yüksek hassasiyetli GPS & ivmeölçer yuvası",
      "Ferhat Spor CRS Analiz Paneli ile tam veri uyumu",
      "Nefes alabilen ultra hafif kompresyon kumaş"
    ]
  },
  "Pro Antrenman Forma Seti": {
    aciklama: "Yüksek tempolu takım antrenmanları ve hazırlık maçları için ter tutmayan mikrofiber kumaştan üretilmiş profesyonel set.",
    ozellikler: [
      "Ter emici Dry-Fit mikro gözenekli dokuma",
      "Forma, şort ve tozluktan oluşan 3 parçalı takım seti",
      "Kulüp arması ve sırt numarası baskısına uygun yüzey"
    ]
  },
  "Pro Grip Kaleci Eldiveni": {
    aciklama: "4 mm Alman Contact Lateks avuç içi kaplamasıyla ıslak ve kuru zeminlerde maksimum top tutuşu sağlayan profesyonel kaleci eldiveni.",
    ozellikler: [
      "4 mm yüksek tutuşlu Contact Lateks yüzey",
      "Çıkarılabilir parmak koruma (Fingersave) desteği",
      "Çift sargılı elastik bilek sabitleme bandı"
    ]
  },
  "Ferhat Pro Karbon Krampon": {
    aciklama: "Karbon fiber taban plakası ve hibrit çivi dizilimiyle ani hızlanma ve yüksek zemin tutuşu sunan elit maç kramponu.",
    ozellikler: [
      "Ultra hafif karbon fiber hız tabanı (185 gr)",
      "Doğal ve hibrit çim sahalara uygun FG/AG çivi yapısı",
      "Ayağı çorap gibi saran örgü bilek desteği"
    ]
  },
  "24'lü Çeviklik & Slalom Seti": {
    aciklama: "Teknik heyetlerin koordinasyon, çabukluk ve pas istasyonu drilleri için hazırlanan kırılmaz esnek antrenman seti.",
    ozellikler: [
      "24 adet yüksek görünürlüklü esnek huni ve slalom çanağı",
      "Üzerine basıldığında kırılmayan özel polimer malzeme",
      "Taşıma askısı ve saha düzenleme çantası dahil"
    ]
  },
  "Karbon Fiber Pro Tekmelik": {
    aciklama: "Darbe emici iç süngeri ve gerçek karbon fiber dış kabuğuyla ikili mücadelelerde maksimum koruma ve hafiflik sağlar.",
    ozellikler: [
      "Yüksek darbe dayanımlı gerçek karbon fiber kabuk",
      "Kaymayı önleyen çift elastik sabitleme bandı",
      "Anatomik sağ/sol bacak uyumlu ergonomik tasarım"
    ]
  },
  "Manyetik Pro Taktik Panosu": {
    aciklama: "Maç öncesi soyunma odası ve saha kenarı diziliş planlamaları için çift taraflı tam saha/yarı saha manyetik taktik tahtası.",
    ozellikler: [
      "24 adet numaralı manyetik oyuncu ve hakem taşı",
      "Silinebilir taktik kalemi ve manyetik silgi seti",
      "Alüminyum çerçeveli dayanıklı profesyonel gövde"
    ]
  }
};

/* ==========================================================================
   Tüm Buton ve Modal Etkileşimleri
   ========================================================================== */
document.addEventListener("click", function (e) {
  // 1. Oturumu Kapat
  if (e.target.closest("#fsCikisYapBtn")) {
    e.preventDefault();
    localStorage.removeItem("fsAktifKullanici");
    window.location.href = "index.html";
    return;
  }

  // 2. Sepete Ekle
  const sepeteEkleBtn = e.target.closest(".fs-sepete-ekle-btn");
  if (sepeteEkleBtn && sepeteEkleBtn.id !== "fsUrunModalSepetBtn") {
    e.preventDefault();
    const kart = sepeteEkleBtn.closest(".fs-urun-kart");
    const adEl = kart ? kart.querySelector(".fs-urun-ad") : null;
    const resimEl = kart ? kart.querySelector(".fs-urun-resim") : null;
    const fiyatEl = kart ? kart.querySelector(".fs-urun-fiyat") : null;

    const urunAdi =
      sepeteEkleBtn.getAttribute("data-urun") ||
      (adEl ? adEl.textContent.trim() : "Kulüp Ekipmanı");
    const urunGorsel = resimEl
      ? resimEl.getAttribute("src")
      : "assets/img/urun-mac-topu.jpg";
    const fiyatMetin = fiyatEl ? fiyatEl.textContent : "0";
    const urunFiyat = parseInt(fiyatMetin.replace(/[^\d]/g, ""), 10) || 0;

    sepetUrunler = fsSepetVerisiniOku();
    const mevcutUrun = sepetUrunler.find(function (u) {
      return u.ad === urunAdi;
    });

    if (mevcutUrun) {
      mevcutUrun.adet += 1;
    } else {
      sepetUrunler.push({
        ad: urunAdi,
        fiyat: urunFiyat,
        gorsel: urunGorsel,
        adet: 1
      });
    }

    fsSepetiGuncelle();
    fsBildirimGoster(urunAdi + " sepete eklendi.");

    const eskiIcerik = sepeteEkleBtn.innerHTML;
    sepeteEkleBtn.classList.add("fs-eklendi");
    sepeteEkleBtn.innerHTML = '<i class="fa-solid fa-check me-2"></i>Sepete Eklendi!';

    setTimeout(function () {
      sepeteEkleBtn.classList.remove("fs-eklendi");
      sepeteEkleBtn.innerHTML = eskiIcerik;
    }, 1400);
    return;
  }

  // 3. Profil Sepeti Kontrolleri
  const artirBtn = e.target.closest("[data-sepet-artir]");
  if (artirBtn) {
    const idx = parseInt(artirBtn.getAttribute("data-sepet-artir"), 10);
    if (sepetUrunler[idx]) {
      sepetUrunler[idx].adet += 1;
      fsSepetiGuncelle();
    }
    return;
  }

  const azaltBtn = e.target.closest("[data-sepet-azalt]");
  if (azaltBtn) {
    const idx = parseInt(azaltBtn.getAttribute("data-sepet-azalt"), 10);
    if (sepetUrunler[idx]) {
      if (sepetUrunler[idx].adet > 1) {
        sepetUrunler[idx].adet -= 1;
      } else {
        sepetUrunler.splice(idx, 1);
      }
      fsSepetiGuncelle();
    }
    return;
  }

  const silBtn = e.target.closest("[data-sepet-sil]");
  if (silBtn) {
    const idx = parseInt(silBtn.getAttribute("data-sepet-sil"), 10);
    if (sepetUrunler[idx]) {
      sepetUrunler.splice(idx, 1);
      fsSepetiGuncelle();
    }
    return;
  }

  if (e.target.closest("#fsSiparisOnayBtn")) {
    if (sepetUrunler.length === 0) {
      fsBildirimGoster("Sepetinizde onaylanacak ürün bulunmuyor.", "uyari");
      return;
    }
    fsBildirimGoster("CRS ekipman siparişiniz başarıyla oluşturuldu!");
    sepetUrunler = [];
    fsSepetiGuncelle();
    return;
  }

  // 4. Ürün Beğenme
  const begenBtn = e.target.closest(".fs-begen-btn");
  if (begenBtn) {
    begenBtn.classList.toggle("fs-begenildi");
    const ikon = begenBtn.querySelector("i");
    if (ikon) {
      ikon.classList.toggle("fa-regular");
      ikon.classList.toggle("fa-solid");
    }
    return;
  }

  // 5. Stadyum Modalı
  const acBtn = e.target.closest("[data-stadyum-ac]");
  if (acBtn) {
    const veri = stadyumVerileri[acBtn.getAttribute("data-stadyum-ac")];
    if (veri && document.getElementById("fsStadyumModal")) {
      document.getElementById("fsModalMacBilgi").textContent = veri.macBilgi;
      document.getElementById("fsModalStadyumBaslik").textContent = veri.baslik;
      document.getElementById("fsModalAdresMetin").textContent = veri.adres;
      document.getElementById("fsModalHaritaIframe").src = veri.haritaUrl;
      document.getElementById("fsModalYolTarifiLink").href = veri.yolTarifiUrl;
      document.getElementById("fsModalUlasim").textContent = veri.ulasim;
      document.getElementById("fsModalGiris").textContent = veri.giris;
      document.getElementById("fsModalZemin").textContent = veri.zemin;
      document.getElementById("fsModalKapasite").textContent = veri.kapasite;
      const modalKopyalaBtn = document.getElementById("fsModalKopyalaBtn");
      if (modalKopyalaBtn) modalKopyalaBtn.setAttribute("data-kopyala-adres", veri.adres);
      fsModalAc("fsStadyumModal");
    }
    return;
  }

  if (e.target.closest("#fsModalKapatBtn") || e.target.id === "fsStadyumModal") {
    fsModalKapat("fsStadyumModal");
    return;
  }

  // 6. Adresi Kopyala
  const kopyalaBtn = e.target.closest("[data-kopyala-adres]");
  if (kopyalaBtn) {
    const adres = kopyalaBtn.getAttribute("data-kopyala-adres");
    if (!adres) return;

    const onayGoster = function () {
      const yaziSpan = kopyalaBtn.querySelector("span");
      const eskiMetin = yaziSpan ? yaziSpan.textContent : "";
      kopyalaBtn.classList.add("fs-kopyalandi");
      if (yaziSpan) yaziSpan.textContent = "Kopyalandı!";
      fsBildirimGoster("Stadyum adresi panoya kopyalandı.");
      setTimeout(function () {
        kopyalaBtn.classList.remove("fs-kopyalandi");
        if (yaziSpan) yaziSpan.textContent = eskiMetin;
      }, 2000);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(adres).then(onayGoster);
    } else {
      const geciciAlan = document.createElement("textarea");
      geciciAlan.value = adres;
      document.body.appendChild(geciciAlan);
      geciciAlan.select();
      document.execCommand("copy");
      document.body.removeChild(geciciAlan);
      onayGoster();
    }
    return;
  }

  // 7. Ürün Hızlı İncele Modalı
  const inceleBtn = e.target.closest(".fs-hizli-incele");
  if (inceleBtn && document.getElementById("fsUrunDetayModal")) {
    const kart = inceleBtn.closest(".fs-urun-kart");
    if (!kart) return;
    const ad = kart.querySelector(".fs-urun-ad").textContent.trim();
    const kategori = kart.querySelector(".fs-urun-kategori").textContent.trim();
    const fiyat = kart.querySelector(".fs-urun-fiyat").textContent.trim();
    const resim = kart.querySelector(".fs-urun-resim").getAttribute("src");
    const detay = fsUrunDetaylari[ad] || {
      aciklama: "Ferhat Spor profesyonel kulüp standartlarında üretilmiş lisanslı takım ekipmanı.",
      ozellikler: ["Yüksek dayanıklılık ve saha performansı", "CRS kulüp tedarik güvencesi"]
    };

    document.getElementById("fsUrunModalBaslik").textContent = ad;
    document.getElementById("fsUrunModalKategori").textContent = kategori;
    document.getElementById("fsUrunModalFiyat").textContent = fiyat;
    document.getElementById("fsUrunModalResim").setAttribute("src", resim);
    document.getElementById("fsUrunModalAciklama").textContent = detay.aciklama;
    document.getElementById("fsUrunModalOzellikler").innerHTML = detay.ozellikler
      .map(function (m) {
        return '<li><i class="fa-solid fa-check"></i> ' + fsHtmlKacis(m) + "</li>";
      })
      .join("");
    document.getElementById("fsUrunModalSepetBtn").setAttribute("data-modal-urun-ad", ad);
    fsModalAc("fsUrunDetayModal");
    return;
  }

  const modalSepetBtn = e.target.closest("#fsUrunModalSepetBtn");
  if (modalSepetBtn) {
    const hedefUrun = modalSepetBtn.getAttribute("data-modal-urun-ad");
    const kartButon = document.querySelector('.fs-sepete-ekle-btn[data-urun="' + hedefUrun + '"]');
    if (kartButon) kartButon.click();
    const eski = modalSepetBtn.innerHTML;
    modalSepetBtn.innerHTML = '<i class="fa-solid fa-check me-2"></i>Sepete Eklendi!';
    setTimeout(function () {
      modalSepetBtn.innerHTML = eski;
    }, 1200);
    return;
  }

  if (e.target.closest("#fsUrunModalKapatBtn") || e.target.id === "fsUrunDetayModal") {
    fsModalKapat("fsUrunDetayModal");
    return;
  }

  // 8. Scout Oyuncu Dosyası Modalı
  const scoutBtn = e.target.closest("[data-oyuncu-detay]");
  if (scoutBtn && document.getElementById("fsScoutModal")) {
    const ad = scoutBtn.getAttribute("data-oyuncu-detay");
    const veri = fsScoutVerileri[ad];
    if (veri) {
      document.getElementById("fsScoutModalAd").textContent = ad;
      document.getElementById("fsScoutModalMevki").textContent = veri.mevki;
      document.getElementById("fsScoutModalKulup").textContent = veri.kulup;
      document.getElementById("fsScoutModalLogo").setAttribute("src", veri.logo);
      document.getElementById("fsScoutModalDeger").textContent = veri.deger;
      document.getElementById("fsScoutModalNot").textContent = veri.not;
      document.getElementById("fsScoutModalMetrikIzgara").innerHTML = veri.metrikler
        .map(function (m) {
          return (
            '<div class="fs-modal-bilgi-oge">' +
              '<i class="fa-solid fa-chart-simple"></i>' +
              "<div><span>" + fsHtmlKacis(m.etiket) + "</span><strong>" + fsHtmlKacis(m.deger) + "</strong></div>" +
            "</div>"
          );
        })
        .join("");
      fsModalAc("fsScoutModal");
    }
    return;
  }

  if (e.target.closest("#fsScoutModalKapatBtn") || e.target.id === "fsScoutModal") {
    fsModalKapat("fsScoutModal");
    return;
  }

  // 9. Örnek Rapor Önizleme & İndirme Modalı
  if (e.target.closest("#fsOrnekRaporAcBtn")) {
    fsModalAc("fsRaporModal");
    return;
  }

  if (e.target.closest("#fsRaporIndirAksiyonBtn")) {
    const raporMetni = [
      "FERHAT SPOR — CRS & SCOUT ÖRNEK MAÇ RAPORU",
      "============================================",
      "Karşılaşma: Anadolu Gücü 3 - 1 Karadeniz SK (Süper Lig 13. Hafta)",
      "Toplam xG: 2.48 - 1.12 | Topla Oynama: %57 - %43",
      "Takım Koşu Mesafesi: 114.6 km | Yüksek Şiddetli Sprint: 218",
      "3. Bölge Dikine Pas Başarısı: %84",
      "Maçın Oyuncusu: Kerem Yılmaz (CRS 8.9 | 0.72 xG | 34.4 km/s)",
      "CRS Ekipman Durumu: GPS Sensör Modülü v4.2 aktif"
    ].join("\n");
    const blob = new Blob([raporMetni], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "FerhatSpor-Ornek-Scout-CRS-Raporu.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    fsBildirimGoster("Örnek CRS & Scout raporu indirildi.");
    return;
  }

  if (e.target.closest("#fsRaporModalKapatBtn") || e.target.id === "fsRaporModal") {
    fsModalKapat("fsRaporModal");
  }
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    fsModalKapat("fsStadyumModal");
    fsModalKapat("fsUrunDetayModal");
    fsModalKapat("fsScoutModal");
    fsModalKapat("fsRaporModal");
  }
});

/* ==========================================================================
   Canlı Kullanıcı Yorumu Ekleme (XSS Güvenli)
   ========================================================================== */
document.addEventListener("submit", function (e) {
  if (e.target && e.target.id === "fsYeniYorumForm") {
    e.preventDefault();
    const ad = document.getElementById("fsYorumAd").value.trim();
    const unvan = document.getElementById("fsYorumUnvan").value.trim();
    const icerik = document.getElementById("fsYorumIcerik").value.trim();
    const liste = document.getElementById("fsYorumKartlari");

    if (!ad || !unvan || !icerik || !liste) return;

    const yeniKart = document.createElement("div");
    yeniKart.className = "col-md-4";
    yeniKart.innerHTML =
      '<div class="fs-yorum-kart fs-gorunum-animasyon fs-gorundu">' +
        '<i class="fa-solid fa-quote-right fs-yorum-alinti-ikon"></i>' +
        '<div class="fs-yorum-yildizlar">' +
          '<i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>' +
          '<i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>' +
          '<i class="fa-solid fa-star"></i>' +
        "</div>" +
        '<p class="fs-yorum-metin">"' + fsHtmlKacis(icerik) + '"</p>' +
        '<div class="fs-yorum-yazar">' +
          '<div class="fs-yorum-avatar"><i class="fa-solid fa-user"></i></div>' +
          "<div><h4>" + fsHtmlKacis(ad) + "</h4><span>" + fsHtmlKacis(unvan) + "</span></div>" +
        "</div>" +
      "</div>";

    liste.appendChild(yeniKart);
    fsBildirimGoster("Yorumunuz başarıyla eklendi!");
    e.target.reset();
  }
});