// Update this URL once your Pass4Paws web app is live
const APP_URL = "https://app.pass4paws.com";

const DICTIONARY = {
  en: {
    navTag: "for happy, healthy pets",
    navMeet: "Meet Kla & Malis",
    navCamera: "Smart Camera",
    navMoments: "Everyday Moments",
    navHome: "Made for Pet Parents",
    navCta: "Open Pass4Paws",
    heroPill: "A digital pet passport made with love in Cambodia",
    heroTitle: 'Their little book of <span class="accent-warm">health, care</span> &amp; adventures.',
    heroDesc:
      "Keep your dog or cat’s vaccines, active care, and special conditions cozy in one digital passport—snap a photo of their vet booklet with Smart Camera, and keep it ready offline everywhere.",
    heroBtn: "Make Your Pet’s Passport",
    heroLink: "Peek at Kla & Malis ↓",
    heroNote: "Free • Add to Home Screen (iOS & Android) • Works offline • <strong>EN ⇄ ខ្មែរ</strong>",
    heroBadgeTitle: "Vaccines & Active Care Up to Date",
    heroBadgeSub: "Offline QR Pass • Ready for Dr. Sokha",
    meetEyebrow: "Flip through a real Digital Passport",
    meetTitle: "Meet Kla & Malis",
    meetDesc:
      "Tap a Polaroid to see the redesigned Pass4Paws Digital Passport—complete with vitals, MRZ microchip band, vaccine status, active care, and special conditions.",
    statusProtected: "Up to Date",
    statusSoon: "Due in 6d",
    klaQuote: "“Loves belly rubs & dried fish”",
    malisQuote: "“Professional sunbeam napper”",
    cardFieldName: "NAME",
    vitalAge: "AGE",
    vitalWeight: "WEIGHT",
    vitalSex: "SEX",
    cardConditionsLabel: "SPECIAL CONDITIONS",
    actVaccine: "Log Vaccine",
    actCheckup: "Log Checkup",
    actShare: "Share Passport",
    camBadge: "New • Smart Camera",
    camTitle: "Snap their paper booklet. Pass4Paws sorts the rest.",
    camDesc:
      "Point the floating Smart Camera at one or more pages of your vet booklet or vaccine stickers. It automatically matches the right pet—or creates a brand-new profile—and pulls out vaccines, checkups, and special conditions for you to review in one tap.",
    camChip1: "✓ Auto-matches your pet",
    camChip2: "✓ Multi-page booklet scan",
    camChip3: "✓ Vaccines, checkups & conditions",
    scanReviewTitle: "Smart Scan Review",
    scanMatched: "Matched: Kla • ខ្លា",
    scanSaveBtn: "Save 3 Selected Records →",
    momEyebrow: "Built for real life with pets",
    momTitle: "Less paperwork. More belly rubs.",
    m1Title: "One-tap pills for Rabies, Core, Flea & Deworming",
    m1Desc:
      "Pick Rabies, Core, Flea & Tick, or Deworming in one tap—or type with instant auto-suggest. Pass4Paws remembers past doses to suggest the right next due date with Quick set interval chips.",
    m2Title: "Add to Home Screen — no app store needed",
    m2Desc:
      "Install Pass4Paws right from Safari or Chrome in seconds for 100% offline access at clinics & borders, with instant click-to-update releases whenever new features drop.",
    m3Title: "Gentle nudges before booster day",
    m3Desc:
      "Life gets busy. We’ll send you a friendly reminder 30 days and 7 days before Rabies, DHPP, FVRCP, or deworming is due—and float urgent pets to the front of your deck.",
    m4Title: "Instant QR Pass, Telegram link & PDF",
    m4Desc:
      "Show your pet’s QR Pass right from the card, send a bilingual English / ខ្មែរ link on Telegram for groomers & pet hotels, or export a print-ready PDF for flights.",
    commEyebrow: "Cambodia-first • Global-ready",
    commTitle: "From Phnom Penh vet clinics to flights abroad",
    commDesc:
      "Pre-loaded with local Cambodian breeds and vaccines, instant English & ខ្មែរ switching, pull-to-refresh syncing, and print-ready PDFs wherever your adventures go.",
    ctaTitle: "Give your best friend a passport of their own.",
    ctaDesc:
      "Takes less than a minute. Free for pet parents, works offline right from your phone’s home screen.",
    ctaPrimary: "🐾 Create Free Passport",
    ctaSecondary: "Try Demo with Kla & Malis",
    footerTag: "Pass4Paws — Made with love for pets & their humans",
    footerSample: "Sample Passports",
    footerMoments: "How It Helps",
    footerOpen: "Open App",
  },
  km: {
    navTag: "សម្រាប់សត្វចិញ្ចឹមដែលអ្នកស្រឡាញ់",
    navMeet: "ស្គាល់ ខ្លា និង ម្លិះ",
    navCamera: "កាមេរ៉ាឆ្លាតវៃ",
    navMoments: "ជីវិតប្រចាំថ្ងៃជាមួយសត្វ",
    navHome: "សម្រាប់ម្ចាស់សត្វ",
    navCta: "បើក Pass4Paws",
    heroPill: "លិខិតឆ្លងដែនសត្វចិញ្ចឹម បង្កើតដោយក្តីស្រឡាញ់នៅកម្ពុជា",
    heroTitle: 'សៀវភៅតូចដ៏កក់ក្តៅ សម្រាប់ <span class="accent-warm">សុខភាព និងការថែទាំ</span> មិត្តសម្លាញ់របស់អ្នក។',
    heroDesc:
      "រក្សាទុកប្រវត្តិវ៉ាក់សាំង ការថែទាំបច្ចុប្បន្ន និងលក្ខខណ្ឌពិសេសរបស់ឆ្កែ ឬឆ្មាក្នុងលិខិតឆ្លងដែនឌីជីថលតែមួយ—ថតរូបសៀវភៅពេទ្យដោយកាមេរ៉ាឆ្លាតវៃ និងប្រើបានគ្មានអ៊ីនធឺណិតគ្រប់ទីកន្លែង។",
    heroBtn: "បង្កើតលិខិតឆ្លងដែនសត្វ",
    heroLink: "មើលគំរូ ខ្លា និង ម្លិះ ↓",
    heroNote: "ឥតគិតថ្លៃ • បន្ថែមទៅអេក្រង់ដើម (iOS & Android) • គ្មានអ៊ីនធឺណិត • <strong>EN ⇄ ខ្មែរ</strong>",
    heroBadgeTitle: "វ៉ាក់សាំង និងការថែទាំមានភាពទាន់សម័យ",
    heroBadgeSub: "កាត QR គ្មានអ៊ីនធឺណិត • ត្រៀមសម្រាប់ពេទ្យសត្វ",
    meetEyebrow: "សាកល្បងបើកមើលលិខិតឆ្លងដែនឌីជីថល",
    meetTitle: "ស្គាល់ ខ្លា និង ម្លិះ",
    meetDesc:
      "ចុចលើរូបភាពដើម្បីមើលកាត Pass4Paws ជំនាន់ថ្មី—មានព័ត៌មានសុខភាព លេខមីក្រូឈីប ស្ថានភាពវ៉ាក់សាំង ការថែទាំបច្ចុប្បន្ន និងលក្ខខណ្ឌពិសេស។",
    statusProtected: "ទាន់សម័យ",
    statusSoon: "ជិតដល់ថ្ងៃ (៦ថ្ងៃ)",
    klaQuote: "“ចូលចិត្តអង្អែលពោះ និងត្រីងៀត”",
    malisQuote: "“ចូលចិត្តដេកហាលថ្ងៃពេលព្រឹក”",
    cardFieldName: "ឈ្មោះ",
    vitalAge: "អាយុ",
    vitalWeight: "ទម្ងន់",
    vitalSex: "ភេទ",
    cardConditionsLabel: "លក្ខខណ្ឌពិសេស",
    actVaccine: "កត់វ៉ាក់សាំង",
    actCheckup: "កត់ការពិនិត្យ",
    actShare: "ចែករំលែក",
    camBadge: "ថ្មី • កាមេរ៉ាឆ្លាតវៃ",
    camTitle: "ថតសៀវភៅវ៉ាក់សាំងក្រដាស។ ទុកឱ្យ Pass4Paws រៀបចំឱ្យ។",
    camDesc:
      "គ្រាន់តែថតមួយ ឬច្រើនទំព័រនៃសៀវភៅពេទ្យសត្វ ឬស្ទីគ័រវ៉ាក់សាំង។ កាមេរ៉ាឆ្លាតវៃនឹងផ្គូផ្គងសត្វចិញ្ចឹមដោយស្វ័យប្រវត្តិ—ឬបង្កើតប្រវត្តិសត្វថ្មី—ហើយដកស្រង់វ៉ាក់សាំង ការពិនិត្យសុខភាព និងលក្ខខណ្ឌពិសេសឱ្យអ្នកពិនិត្យមុនរក្សាទុក។",
    camChip1: "✓ ផ្គូផ្គងសត្វស្វ័យប្រវត្តិ",
    camChip2: "✓ ស្កេនច្រើនទំព័រព្រមគ្នា",
    camChip3: "✓ វ៉ាក់សាំង ការពិនិត្យ និងលក្ខខណ្ឌពិសេស",
    scanReviewTitle: "ពិនិត្យលទ្ធផលស្កេន",
    scanMatched: "ផ្គូផ្គង៖ ខ្លា • Kla",
    scanSaveBtn: "រក្សាទុកកំណត់ត្រា ៣ ដែលបានជ្រើស →",
    momEyebrow: "រចនាសម្រាប់ជីវិតពិតជាមួយសត្វចិញ្ចឹម",
    momTitle: "កាត់បន្ថយក្រដាសស្នាម។ បន្ថែមពេលវេលាលេងជាមួយគេ។",
    m1Title: "ចុចតែម្តងសម្រាប់ Rabies, Core, ចៃ និងថ្នាំទម្លាក់ព្រូន",
    m1Desc:
      "ជ្រើសរើស Rabies, Core, Flea & Tick ឬ Deworming ដោយចុចតែម្តង—ឬវាយស្វែងរកដោយស្វ័យប្រវត្តិ។ Pass4Paws ចងចាំប្រវត្តិដូសចាស់ ដើម្បីណែនាំថ្ងៃចាក់បន្ទាប់យ៉ាងត្រឹមត្រូវ។",
    m2Title: "បន្ថែមទៅអេក្រង់ដើម — មិនបាច់ទាញយកពី App Store",
    m2Desc:
      "ដំឡើង Pass4Paws ពី Safari ឬ Chrome ក្នុងប៉ុន្មានវិនាទី សម្រាប់ការបើកប្រើគ្មានអ៊ីនធឺណិត ១០០% និងចុចធ្វើបច្ចុប្បន្នភាពភ្លាមៗពេលមានកំណែថ្មី។",
    m3Title: "ការរំលឹកទន់ភ្លន់មុនថ្ងៃចាក់វ៉ាក់សាំង",
    m3Desc:
      "យើងជួយរំលឹកអ្នកមុន ៣០ ថ្ងៃ និង ៧ ថ្ងៃ មុនថ្ងៃចាក់ Rabies, DHPP, FVRCP ឬថ្នាំទម្លាក់ព្រូន ហើយរៀបចំសត្វដែលត្រូវការថែទាំបន្ទាន់មកមុនគេ។",
    m4Title: "កាត QR តំណភ្ជាប់ Telegram និង PDF ភ្លាមៗ",
    m4Desc:
      "បង្ហាញកាត QR ពីលើលិខិតឆ្លងដែន ផ្ញើតំណភ្ជាប់ពីរភាសា អង់គ្លេស / ខ្មែរ តាម Telegram ឬនាំចេញជា PDF ស្អាតសម្រាប់ការធ្វើដំណើរ។",
    commEyebrow: "រចនាសម្រាប់កម្ពុជា • ប្រើបានទូទាំងពិភពលោក",
    commTitle: "ចាប់ពីគ្លីនិកពេទ្យសត្វនៅភ្នំពេញ រហូតដល់ការធ្វើដំណើរឆ្លងប្រទេស",
    commDesc:
      "មានស្រាប់នូវពូជសត្វ និងវ៉ាក់សាំងនៅកម្ពុជា ប្តូរភាសាភ្លាមៗ អូសចុះដើម្បីធ្វើបច្ចុប្បន្នភាព និងនាំចេញជា PDF គ្រប់ពេល។",
    ctaTitle: "បង្កើតលិខិតឆ្លងដែនផ្ទាល់ខ្លួន សម្រាប់មិត្តសម្លាញ់របស់អ្នក។",
    ctaDesc:
      "ចំណាយពេលក្រោមមួយនាទី ឥតគិតថ្លៃ និងប្រើបានគ្មានអ៊ីនធឺណិតលើអេក្រង់ទូរស័ព្ទ។",
    ctaPrimary: "🐾 បង្កើតលិខិតឆ្លងដែនឥតគិតថ្លៃ",
    ctaSecondary: "សាកល្បងជាមួយ ខ្លា និង ម្លិះ",
    footerTag: "Pass4Paws — បង្កើតដោយក្តីស្រឡាញ់សម្រាប់សត្វចិញ្ចឹម និងម្ចាស់",
    footerSample: "គំរូលិខិតឆ្លងដែន",
    footerMoments: "របៀបជួយអ្នក",
    footerOpen: "បើកកម្មវិធី",
  },
};

const SAMPLE_PETS = {
  kla: {
    photo: "assets/pet-kla.jpg",
    alt: "Kla the Cambodian Razorback dog",
    name: "Kla (ខ្លា)",
    breed: "Cambodian Razorback",
    neutered: "Spayed / Neutered",
    age: "3y 2m",
    weight: "18.4 kg",
    sex: "Male",
    chip: "900 118 004 291 082",
    statusLabel: "Up to Date",
    statusTone: "green",
    vaxName: "Rabies (Annual)",
    vaxSub: "Next booster · 28/04/2027",
    vaxCountdown: "142 days left",
    vaxTone: "emerald",
    hasActiveCare: true,
    careTitle: "Annual Wellness Check",
    careSub: "Active Care · Heartworm chew (monthly)",
    conditions: [
      { name: "Chicken protein", severe: true },
      { name: "Sensitive skin", severe: false },
    ],
  },
  malis: {
    photo: "assets/pet-malis.jpg",
    alt: "Malis the ginger shorthair cat",
    name: "Malis (ម្លិះ)",
    breed: "Domestic Shorthair",
    neutered: "Spayed / Neutered",
    age: "2y 4m",
    weight: "4.1 kg",
    sex: "Female",
    chip: "900 118 009 442 115",
    statusLabel: "Due Soon",
    statusTone: "amber",
    vaxName: "FVRCP (3-in-1)",
    vaxSub: "Next booster · 13/12/2026",
    vaxCountdown: "6 days left",
    vaxTone: "amber",
    hasActiveCare: false,
    careTitle: "Active Care",
    careSub: "No active care notes",
    conditions: [],
  },
};

const COPY_SVG =
  '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';
const CHECK_SVG =
  '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';

let currentLang = "en";

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const strings = DICTIONARY[lang] || DICTIONARY.en;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (strings[key]) {
      el.innerHTML = strings[key];
    }
  });
  try {
    localStorage.setItem("pass4paws_lang", lang);
  } catch (e) {}
}

function updateThemeIcon() {
  const isDark = document.documentElement.classList.contains("dark");
  const icon = document.getElementById("theme-icon");
  if (icon) icon.textContent = isDark ? "🌙" : "☀️";
}

function selectPet(key) {
  const pet = SAMPLE_PETS[key];
  if (!pet) return;

  const photo = document.getElementById("card-photo");
  photo.src = pet.photo;
  photo.alt = pet.alt;

  document.getElementById("card-name").textContent = pet.name;
  document.getElementById("card-breed").textContent = pet.breed;
  document.getElementById("card-neutered").textContent = pet.neutered;
  document.getElementById("card-age").textContent = pet.age;
  document.getElementById("card-weight").textContent = pet.weight;
  document.getElementById("card-sex").textContent = pet.sex;
  document.getElementById("card-chip").textContent = pet.chip;

  const statusEl = document.getElementById("card-status");
  statusEl.className = "passport-status " + pet.statusTone;
  document.getElementById("card-status-label").textContent = pet.statusLabel;

  document.getElementById("row-vax-icon").className = "row-icon " + pet.vaxTone;
  document.getElementById("card-next-vax-name").textContent = pet.vaxName;
  document.getElementById("card-next-vax-sub").textContent = pet.vaxSub;

  const badgeEl = document.getElementById("card-next-vax-badge");
  badgeEl.textContent = pet.vaxCountdown;
  badgeEl.className = "countdown-badge " + pet.vaxTone;

  const careIcon = document.getElementById("row-care-icon");
  const careTitle = document.getElementById("card-care-title");
  const careSub = document.getElementById("card-care-sub");
  careIcon.className = "row-icon " + (pet.hasActiveCare ? "sky" : "muted");
  careTitle.className = "clinical-title" + (pet.hasActiveCare ? "" : " muted");
  careSub.className = "clinical-sub" + (pet.hasActiveCare ? "" : " muted");
  careTitle.textContent = pet.careTitle;
  careSub.textContent = pet.careSub;

  const heading = document.getElementById("card-conditions-heading");
  const pillsWrap = document.getElementById("card-conditions-pills");
  if (pet.conditions.length > 0) {
    heading.classList.remove("empty");
    pillsWrap.innerHTML = pet.conditions
      .map((c) =>
        c.severe
          ? `<span class="cond-pill severe"><span class="cond-dot"></span><span>${c.name}</span></span>`
          : `<span class="cond-pill">${c.name}</span>`
      )
      .join("");
  } else {
    heading.classList.add("empty");
    pillsWrap.innerHTML = '<span class="cond-empty-text">No special conditions</span>';
  }

  document.querySelectorAll(".polaroid-card").forEach((btn) => {
    const isActive = btn.getAttribute("data-pet") === key;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Wire app links
  document.querySelectorAll("[data-app-link]").forEach((link) => {
    if (link.getAttribute("href") === "#start") return;
    link.setAttribute("href", APP_URL);
  });

  // Restore saved language
  try {
    const savedLang = localStorage.getItem("pass4paws_lang");
    if (savedLang === "km" || savedLang === "en") {
      applyLanguage(savedLang);
    }
  } catch (e) {}

  updateThemeIcon();

  // Language toggle
  const langBtn = document.getElementById("btn-lang");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "km" : "en");
    });
  }

  // Theme toggle
  const themeBtn = document.getElementById("btn-theme");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = document.documentElement.classList.toggle("dark");
      updateThemeIcon();
      try {
        localStorage.setItem("pass4paws_theme", isDark ? "dark" : "light");
      } catch (e) {}
    });
  }

  // Polaroid pet selector
  document.querySelectorAll(".polaroid-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectPet(btn.getAttribute("data-pet"));
    });
  });

  // Copy microchip #
  const copyBtn = document.getElementById("btn-copy-chip");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const chip = document.getElementById("card-chip").textContent;
      const feedback = document.getElementById("chip-copy-feedback");
      const icon = document.getElementById("chip-copy-icon");
      try {
        await navigator.clipboard.writeText(chip);
        copyBtn.classList.add("copied");
        if (icon) icon.innerHTML = CHECK_SVG;
        feedback.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.classList.remove("copied");
          if (icon) icon.innerHTML = COPY_SVG;
          feedback.textContent = "Copy";
        }, 1800);
      } catch (e) {
        feedback.textContent = chip;
      }
    });
  }
});
