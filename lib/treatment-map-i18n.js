(function () {
  'use strict';
  if (!window.isEnglishTranslationActive || !window.TrychologI18n) return;
  const dictionary = {
  "Powiększ mapę": "Enlarge map",
  "Leczenie łysienia androgenowego": "Treatment of androgenetic alopecia",
  "Przeszczep włosów": "Hair transplant",
  "„leczenie” chirurgiczne": "Surgical “treatment”",
  "Instrukcja": "Instructions",
  "Hamowanie łysienia": "Inhibiting hair loss",
  "Blokery receptora androgenowego": "Androgen receptor blockers",
  "Spironolakton": "Spironolactone",
  "💊 tabletki: 50 mg - 100 mg ♀️": "💊 tablets: 50 mg - 100 mg ♀️",
  "💧 wcierka: 5%": "💧 topical: 5%",
  "💧 wcierka Eucapil: 4%": "💧 Eucapil topical: 4%",
  "💧 wcierka: 0,5% - 1%": "💧 topical: 0.5% - 1%",
  "💧 wcierka: 2% - 4% ⚠️": "💧 topical: 2% - 4% ⚠️",
  "Inhibitory enzymu 5-alfa-reduktazy (blokery DHT)": "5-alpha-reductase inhibitors (DHT blockers)",
  "Finasteryd": "Finasteride",
  "💊 tabletki: 0,25 mg - 1 mg ✅": "💊 tablets: 0.25 mg - 1 mg ✅",
  "💧 wcierka: 0,001% - 0,025%": "💧 topical: 0.001% - 0.025%",
  "Dutasteryd": "Dutasteride",
  "💊 kapsułki: 0,5 mg": "💊 capsules: 0.5 mg",
  "💉 mezoterapia: 0,01% - 0,05%": "💉 mesotherapy: 0.01% - 0.05%",
  "17α estradiol": "17α-estradiol",
  "💧 wcierka Pantostin: 0,1%": "💧 Pantostin topical: 0.1%",
  "Palma sabałowa": "Saw palmetto",
  "💊 kapsułki: 320 mg": "💊 capsules: 320 mg",
  "Ketokonazol": "Ketoconazole",
  "💧 szampon: 2%": "💧 shampoo: 2%",
  "Pirokton Olaminy": "Piroctone olamine",
  "💧 szampon: 1%": "💧 shampoo: 1%",
  "Stymulacja wzrostu włosów": "Stimulating hair growth",
  "Włosy uzależnione od stosowania stymulatora": "Hair dependent on continued use of the stimulant",
  "💧 wcierka: 5% ✅ 7% - 12,5%": "💧 topical: 5% ✅ 7% - 12.5%",
  "💊 tabletki: 0,5 mg - 5 mg": "💊 tablets: 0.5 mg - 5 mg",
  "💧 wcierka 1%": "💧 topical: 1%",
  "💧 wcierka 0,1%": "💧 topical: 0.1%",
  "peptydy dr Cyj": "Dr. CYJ peptides",
  "💉 mezoterapia: 4x co 2 tygodnie": "💉 mesotherapy: 4 sessions, every 2 weeks",
  "osocze bogatopłytkowe PRP": "Platelet-rich plasma (PRP)",
  "💉 mezoterapia: 3x co miesiąc": "💉 mesotherapy: 3 sessions, once a month",
  "karboksyterapia": "Carboxytherapy",
  "🧑‍⚕️ 10 - 15 zabiegów co 3 dni": "🧑‍⚕️ 10 - 15 sessions every 3 days",
  "Włosy nie wypadają po odstawieniu": "Hair does not fall out after discontinuation",
  "mikronakłuwanie": "Microneedling",
  "0,5 mm - 1,5 mm, co 1 - 4 tygodnie": "0.5 mm - 1.5 mm, every 1 - 4 weeks",
  "💧 wcierka Serioxyl: 5%": "💧 Serioxyl topical: 5%",
  "masaż skóry głowy": "Scalp massage",
  "codziennie, 15 - 60 minut": "daily, 15 - 60 minutes",
  "stosowany na brodę i brwi": "used for beard and eyebrows",
  "Melatonina": "Melatonin",
  "💧 wcierka: 0,1% - 0,5%": "💧 topical: 0.1% - 0.5%",
  "Informacje mają charakter edukacyjny i nie zastępują konsultacji lekarskiej.": "This information is for educational purposes and does not replace medical consultation.",
  "Resetuj": "Reset",
  "✕ Zamknij": "✕ Close"
};
  window.TrychologI18n.apply(document.getElementById('app'), dictionary);
  [
    ['app','Androgenetic alopecia treatment map'],
    ['map-dialog','Enlarged treatment map'],
    ['map-minus','Zoom out'],
    ['map-plus','Zoom in'],
    ['map-close','Close map']
  ].forEach(([id,label]) => { const el=document.getElementById(id); if (el) el.setAttribute('aria-label',label); });
  const pdf = document.getElementById('link-to-pdf');
  if (pdf) pdf.href = '/leczenie-lysienia-androgenowego/treatment-of-androgenetic-alopecia-in-men-guide.pdf';
}());