/* ==========================================================================
   FERHAT SPOR — APEXCHARTS NEON BENTO & CHART.JS SCOUT RADAR MOTORU
   Koyu Siber-Bento xG/Performans Grafikleri & İkili Oyuncu Radar Kıyaslama
   ========================================================================== */

(function () {
  "use strict";

  const KULUP_GRAFIK_VERILERI = {
    anadolu: {
      ad: "Anadolu Gücü SK",
      haftalar: ["8. Hafta", "9. Hafta", "10. Hafta", "11. Hafta", "12. Hafta", "13. Hafta"],
      xg: [1.92, 2.15, 2.40, 1.88, 2.64, 2.48],
      gol: [2, 2, 3, 1, 3, 3],
      bolgesel: [86, 91, 84, 79, 88]
    },
    baskent: {
      ad: "Başkent SK",
      haftalar: ["8. Hafta", "9. Hafta", "10. Hafta", "11. Hafta", "12. Hafta", "13. Hafta"],
      xg: [1.74, 2.05, 1.95, 2.22, 1.85, 2.10],
      gol: [2, 3, 1, 2, 2, 2],
      bolgesel: [82, 85, 80, 83, 84]
    },
    marmara: {
      ad: "Marmara FK",
      haftalar: ["8. Hafta", "9. Hafta", "10. Hafta", "11. Hafta", "12. Hafta", "13. Hafta"],
      xg: [1.55, 1.78, 1.60, 1.64, 1.92, 1.80],
      gol: [1, 2, 2, 1, 2, 1],
      bolgesel: [78, 84, 77, 88, 81]
    },
    ege: {
      ad: "Ege Yıldızı SK",
      haftalar: ["8. Hafta", "9. Hafta", "10. Hafta", "11. Hafta", "12. Hafta", "13. Hafta"],
      xg: [1.40, 1.52, 1.68, 1.45, 1.91, 1.62],
      gol: [1, 1, 2, 1, 2, 2],
      bolgesel: [80, 82, 85, 74, 77]
    }
  };

  const OYUNCU_RADAR_PROFILLERI = {
    "Kerem Yılmaz": {
      kulup: "Anadolu Gücü SK",
      logo: "assets/img/logo-anadolugucu.png",
      mevki: "Santrafor",
      deger: "€4.80M",
      puan: 88,
      etiketler: ["Bitiricilik", "Hız & Sprint", "Pas & Vizyon", "Fizik Gücü", "Ceza S. Koşu", "Ön Pres"],
      skorlar: [89, 88, 76, 84, 92, 78]
    },
    "Arda Keskin": {
      kulup: "Anadolu Gücü SK",
      logo: "assets/img/logo-anadolugucu.png",
      mevki: "Merkez Orta Saha",
      deger: "€3.90M",
      puan: 86,
      etiketler: ["Bitiricilik", "Hız & Sprint", "Pas & Vizyon", "Fizik Gücü", "Ceza S. Koşu", "Ön Pres"],
      skorlar: [74, 81, 93, 82, 79, 87]
    },
    "Burak Demirtaş": {
      kulup: "Başkent SK",
      logo: "assets/img/logo-baskentsk.png",
      mevki: "Sağ Kanat",
      deger: "€3.40M",
      puan: 85,
      etiketler: ["Bitiricilik", "Hız & Sprint", "Pas & Vizyon", "Fizik Gücü", "Ceza S. Koşu", "Ön Pres"],
      skorlar: [81, 94, 83, 76, 86, 75]
    },
    "Hakan Çelik": {
      kulup: "Marmara FK",
      logo: "assets/img/logo-marmarafk.png",
      mevki: "Stoper",
      deger: "€2.95M",
      puan: 84,
      etiketler: ["Bitiricilik", "Hız & Sprint", "Pas & Vizyon", "Fizik Gücü", "Ceza S. Koşu", "Ön Pres"],
      skorlar: [58, 77, 79, 91, 68, 90]
    },
    "Caner Aksoy": {
      kulup: "Ege Yıldızı SK",
      logo: "assets/img/logo-egeyıldızısk.png",
      mevki: "Ofansif Orta Saha",
      deger: "€2.60M",
      puan: 83,
      etiketler: ["Bitiricilik", "Hız & Sprint", "Pas & Vizyon", "Fizik Gücü", "Ceza S. Koşu", "Ön Pres"],
      skorlar: [80, 79, 89, 74, 84, 76]
    },
    "Mert Aydın": {
      kulup: "Karadeniz SK",
      logo: "assets/img/logo-karadenizsk.png",
      mevki: "Kaleci",
      deger: "€3.10M",
      puan: 85,
      etiketler: ["Refleks", "Çeviklik", "Ayakla Pas", "Hava Hakimiyeti", "Pozisyon", "1v1 Kurtarış"],
      skorlar: [90, 85, 80, 84, 88, 87]
    }
  };

  let apexNesnesi = null;
  let crsYedekChart = null;
  let scoutRadarNesnesi = null;
  let karsilastirRadarNesnesi = null;
  let aktifGrafikModu = "xg-trend";
  let aktifKulupAnahtari = "anadolu";

  // 1. APEXCHARTS NEON BENTO GRAFİĞİ (Yedek Chart.js destekli)
  function crsGrafiginiOlusturVeyaGuncelle() {
    const apexKapsayici = document.getElementById("fsApexAnalizGrafik");
    const veri = KULUP_GRAFIK_VERILERI[aktifKulupAnahtari] || KULUP_GRAFIK_VERILERI.anadolu;

    const altBilgiEl = document.getElementById("fsChartOzetBilgi");
    if (altBilgiEl) {
      const toplamXg = veri.xg.reduce(function (a, b) { return a + b; }, 0).toFixed(2);
      const toplamGol = veri.gol.reduce(function (a, b) { return a + b; }, 0);
      altBilgiEl.textContent =
        veri.ad + " • Son 6 Hafta Kümülatif xG: " + toplamXg + " | Gerçekleşen Gol: " + toplamGol;
    }

    if (apexKapsayici && typeof window.ApexCharts !== "undefined") {
      if (apexNesnesi) {
        apexNesnesi.destroy();
        apexNesnesi = null;
      }

      const ayarlar =
        aktifGrafikModu === "xg-trend"
          ? {
              chart: {
                type: "area",
                height: 270,
                toolbar: { show: false },
                background: "transparent",
                fontFamily: "Inter, sans-serif",
                animations: { enabled: true, easing: "easeinout", speed: 650 }
              },
              theme: { mode: "dark" },
              colors: ["#ff2a55", "#22d3ee"],
              stroke: { curve: "smooth", width: [3.5, 3], dashArray: [0, 5] },
              fill: {
                type: "gradient",
                gradient: {
                  shadeIntensity: 1,
                  opacityFrom: 0.42,
                  opacityTo: 0.02,
                  stops: [0, 95]
                }
              },
              dataLabels: { enabled: false },
              markers: { size: 5, strokeWidth: 2, strokeColors: "#0b101d", hover: { size: 7 } },
              series: [
                { name: "Beklenen Gol (xG)", data: veri.xg },
                { name: "Atılan Gerçek Gol", data: veri.gol }
              ],
              xaxis: {
                categories: veri.haftalar,
                axisBorder: { show: false },
                axisTicks: { show: false },
                labels: { style: { colors: "#94a3b8", fontWeight: 600 } }
              },
              yaxis: {
                min: 0,
                max: 3.6,
                tickAmount: 4,
                labels: { style: { colors: "#64748b" } }
              },
              grid: {
                borderColor: "rgba(255, 255, 255, 0.07)",
                strokeDashArray: 4
              },
              legend: {
                position: "top",
                horizontalAlign: "right",
                labels: { colors: "#e2e8f0" }
              },
              tooltip: { theme: "dark" }
            }
          : {
              chart: {
                type: "bar",
                height: 270,
                toolbar: { show: false },
                background: "transparent",
                fontFamily: "Inter, sans-serif",
                animations: { enabled: true, speed: 600 }
              },
              theme: { mode: "dark" },
              colors: ["#ff2a55", "#22d3ee"],
              plotOptions: {
                bar: { borderRadius: 8, columnWidth: "46%" }
              },
              dataLabels: { enabled: false },
              series: [
                { name: veri.ad + " Endeksi", data: veri.bolgesel },
                { name: "Süper Lig Ortalaması", data: [74, 72, 75, 73, 76] }
              ],
              xaxis: {
                categories: ["3. Bölge Pas %", "Ön Alan Pres", "Hücum Geçişi", "Hava Topu %", "GPS Sprint"],
                axisBorder: { show: false },
                axisTicks: { show: false },
                labels: { style: { colors: "#94a3b8", fontWeight: 600 } }
              },
              yaxis: {
                min: 0,
                max: 100,
                labels: { style: { colors: "#64748b" } }
              },
              grid: {
                borderColor: "rgba(255, 255, 255, 0.07)",
                strokeDashArray: 4
              },
              legend: {
                position: "top",
                horizontalAlign: "right",
                labels: { colors: "#e2e8f0" }
              },
              tooltip: { theme: "dark" }
            };

      apexNesnesi = new window.ApexCharts(apexKapsayici, ayarlar);
      apexNesnesi.render();
      return;
    }

    // Yedek Chart.js koyu tema çizici
    const canvas = document.getElementById("fsCrsAnalizCanvas");
    if (!canvas || typeof window.Chart === "undefined") return;
    if (crsYedekChart) crsYedekChart.destroy();
    crsYedekChart = new window.Chart(canvas.getContext("2d"), {
      type: aktifGrafikModu === "xg-trend" ? "line" : "bar",
      data: {
        labels: aktifGrafikModu === "xg-trend" ? veri.haftalar : ["3. Bölge Pas", "Ön Pres", "Geçiş", "Hava Topu", "GPS Tempo"],
        datasets: [
          {
            label: aktifGrafikModu === "xg-trend" ? "Beklenen Gol (xG)" : veri.ad,
            data: aktifGrafikModu === "xg-trend" ? veri.xg : veri.bolgesel,
            borderColor: "#ff2a55",
            backgroundColor: "rgba(255, 42, 85, 0.35)",
            tension: 0.38,
            fill: true
          },
          {
            label: aktifGrafikModu === "xg-trend" ? "Gerçek Gol" : "Lig Ortalaması",
            data: aktifGrafikModu === "xg-trend" ? veri.gol : [74, 72, 75, 73, 76],
            borderColor: "#22d3ee",
            backgroundColor: "rgba(34, 211, 238, 0.3)",
            tension: 0.35,
            fill: true
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: "#e2e8f0" } } },
        scales: {
          x: { ticks: { color: "#94a3b8" }, grid: { display: false } },
          y: { ticks: { color: "#94a3b8" }, grid: { color: "rgba(255,255,255,0.08)" } }
        }
      }
    });
  }

  // 2. TEKLİ OYUNCU SCOUT RADAR GRAFİĞİ
  function scoutRadarCiz(oyuncuAd) {
    const canvas = document.getElementById("fsScoutRadarCanvas");
    const profil = OYUNCU_RADAR_PROFILLERI[oyuncuAd];
    if (!canvas || !profil || typeof window.Chart === "undefined") return;

    if (scoutRadarNesnesi) {
      scoutRadarNesnesi.destroy();
      scoutRadarNesnesi = null;
    }

    scoutRadarNesnesi = new window.Chart(canvas.getContext("2d"), {
      type: "radar",
      data: {
        labels: profil.etiketler,
        datasets: [
          {
            label: oyuncuAd + " (CRS Profil)",
            data: profil.skorlar,
            backgroundColor: "rgba(255, 42, 85, 0.25)",
            borderColor: "#ff2a55",
            borderWidth: 2.5,
            pointBackgroundColor: "#22d3ee",
            pointBorderColor: "#ffffff",
            pointRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          r: {
            min: 45,
            max: 100,
            ticks: { stepSize: 15, display: false },
            grid: { color: "rgba(255, 255, 255, 0.1)" },
            angleLines: { color: "rgba(255, 255, 255, 0.1)" },
            pointLabels: {
              color: "#cbd5e1",
              font: { family: "Inter", size: 11, weight: "600" }
            }
          }
        }
      }
    });
  }

  // 3. İKİ OYUNCU KARŞILAŞTIRMA RADAR GRAFİĞİ
  function karsilastirmaRadarCiz(oyuncu1Ad, oyuncu2Ad) {
    const canvas = document.getElementById("fsKarsilastirRadarCanvas");
    const p1 = OYUNCU_RADAR_PROFILLERI[oyuncu1Ad];
    const p2 = OYUNCU_RADAR_PROFILLERI[oyuncu2Ad];
    if (!canvas || !p1 || !p2) return;

    const ozetKutu = document.getElementById("fsKarsilastirOzetIzgara");
    if (ozetKutu) {
      const etiketler = ["Bitiricilik / Etki", "Hız & Çeviklik", "Pas & Vizyon", "Fizik Gücü", "Pozisyon / Koşu", "Pres & Savunma"];
      let satirlarHtml = "";
      for (let i = 0; i < 6; i++) {
        const s1 = p1.skorlar[i];
        const s2 = p2.skorlar[i];
        const toplam = Math.max(1, s1 + s2);
        const yuzde1 = Math.round((s1 / toplam) * 100);
        const yuzde2 = 100 - yuzde1;
        satirlarHtml +=
          '<div class="fs-karsilastirma-bar-satir">' +
            '<div class="fs-karsilastirma-ust">' +
              '<span class="fs-ev-deger">' + s1 + "</span>" +
              "<span>" + etiketler[i] + "</span>" +
              '<span class="fs-dep-deger">' + s2 + "</span>" +
            "</div>" +
            '<div class="fs-cift-bar-iz">' +
              '<div class="fs-cift-bar-ev" style="width:' + yuzde1 + '%"></div>' +
              '<div class="fs-cift-bar-dep" style="width:' + yuzde2 + '%"></div>' +
            "</div>" +
          "</div>";
      }
      ozetKutu.innerHTML = satirlarHtml;
    }

    const baslikSol = document.getElementById("fsKiyasBaslikSol");
    const baslikSag = document.getElementById("fsKiyasBaslikSag");
    if (baslikSol) {
      baslikSol.innerHTML =
        '<img src="' + p1.logo + '" alt="" style="width:38px;height:38px;border-radius:50%;object-fit:cover;">' +
        '<div><strong class="text-white d-block">' + oyuncu1Ad + '</strong><small class="text-danger fw-bold">' + p1.deger + " • CRS " + p1.puan + "</small></div>";
    }
    if (baslikSag) {
      baslikSag.innerHTML =
        '<div class="text-end"><strong class="text-white d-block">' + oyuncu2Ad + '</strong><small class="text-info fw-bold">' + p2.deger + " • CRS " + p2.puan + "</small></div>" +
        '<img src="' + p2.logo + '" alt="" style="width:38px;height:38px;border-radius:50%;object-fit:cover;">';
    }

    if (typeof window.Chart === "undefined") return;
    if (karsilastirRadarNesnesi) {
      karsilastirRadarNesnesi.destroy();
      karsilastirRadarNesnesi = null;
    }

    karsilastirRadarNesnesi = new window.Chart(canvas.getContext("2d"), {
      type: "radar",
      data: {
        labels: ["Bitiricilik", "Hız & Sprint", "Pas & Vizyon", "Fizik Gücü", "Pozisyon / Koşu", "Pres & Savunma"],
        datasets: [
          {
            label: oyuncu1Ad,
            data: p1.skorlar,
            backgroundColor: "rgba(255, 42, 85, 0.25)",
            borderColor: "#ff2a55",
            borderWidth: 2.5,
            pointBackgroundColor: "#ff2a55",
            pointRadius: 4
          },
          {
            label: oyuncu2Ad,
            data: p2.skorlar,
            backgroundColor: "rgba(34, 211, 238, 0.25)",
            borderColor: "#22d3ee",
            borderWidth: 2.5,
            pointBackgroundColor: "#22d3ee",
            pointRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "top",
            labels: {
              color: "#e2e8f0",
              font: { family: "Inter", size: 12, weight: "700" },
              usePointStyle: true
            }
          }
        },
        scales: {
          r: {
            min: 45,
            max: 100,
            ticks: { display: false, stepSize: 15 },
            grid: { color: "rgba(255, 255, 255, 0.1)" },
            angleLines: { color: "rgba(255, 255, 255, 0.1)" },
            pointLabels: {
              color: "#cbd5e1",
              font: { family: "Inter", size: 11, weight: "600" }
            }
          }
        }
      }
    });
  }

  window.FsCharts = {
    profiller: OYUNCU_RADAR_PROFILLERI,
    scoutRadarCiz: scoutRadarCiz,
    karsilastirmaRadarCiz: karsilastirmaRadarCiz,
    yenile: crsGrafiginiOlusturVeyaGuncelle
  };

  document.addEventListener("DOMContentLoaded", function () {
    crsGrafiginiOlusturVeyaGuncelle();

    document.querySelectorAll("[data-crs-sekme]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-crs-sekme]").forEach(function (b) { b.classList.remove("fs-aktif"); });
        btn.classList.add("fs-aktif");
        aktifGrafikModu = btn.getAttribute("data-crs-sekme");
        crsGrafiginiOlusturVeyaGuncelle();
      });
    });

    document.querySelectorAll("[data-crs-kulup]").forEach(function (hap) {
      hap.addEventListener("click", function () {
        document.querySelectorAll("[data-crs-kulup]").forEach(function (h) { h.classList.remove("fs-aktif"); });
        hap.classList.add("fs-aktif");
        aktifKulupAnahtari = hap.getAttribute("data-crs-kulup");
        crsGrafiginiOlusturVeyaGuncelle();
      });
    });

    document.addEventListener("click", function (e) {
      const scoutBtn = e.target.closest("[data-oyuncu-detay]");
      if (scoutBtn) {
        const oyuncuAd = scoutBtn.getAttribute("data-oyuncu-detay");
        setTimeout(function () { scoutRadarCiz(oyuncuAd); }, 60);
      }
    });
  });
})();
