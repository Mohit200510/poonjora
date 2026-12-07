import React, { useEffect, useState } from "react";

import {
  LuFlower2,
  LuSparkles,
  LuInfo,
  LuMoon,
  LuSun,
  LuOrbit,
  LuSunrise,
  LuSunset,
  LuMoonStar,
  LuCalendarDays,
  LuCalendarCheck,
} from "react-icons/lu";

import PanchangMuhurat from "./PanchangMuhurat";
import styles from "./PanchangDetails.module.css";

// ======================================================
// HINDI TRANSLATIONS
// ======================================================

const hindiNames = {
  // Days
  Sunday: "रविवार",
  Monday: "सोमवार",
  Tuesday: "मंगलवार",
  Wednesday: "बुधवार",
  Thursday: "गुरुवार",
  Friday: "शुक्रवार",
  Saturday: "शनिवार",

  // Paksha
  shukla: "शुक्ल पक्ष",
  krishna: "कृष्ण पक्ष",
  "Shukla Paksha": "शुक्ल पक्ष",
  "Krishna Paksha": "कृष्ण पक्ष",

  // Tithi
  Pratipada: "प्रतिपदा",
  Dwitiya: "द्वितीया",
  Dvitiya: "द्वितीया",
  Tritiya: "तृतीया",
  Chaturthi: "चतुर्थी",
  Panchami: "पंचमी",
  Shashthi: "षष्ठी",
  Shashti: "षष्ठी",
  Saptami: "सप्तमी",
  Ashtami: "अष्टमी",
  Navami: "नवमी",
  Dashami: "दशमी",
  Ekadashi: "एकादशी",
  Dwadashi: "द्वादशी",
  Dvadashi: "द्वादशी",
  Trayodashi: "त्रयोदशी",
  Chaturdashi: "चतुर्दशी",
  Purnima: "पूर्णिमा",
  Amavasya: "अमावस्या",

  // Nakshatra
  Ashwini: "अश्विनी",
  Ashvini: "अश्विनी",
  Bharani: "भरणी",
  Krittika: "कृत्तिका",
  Rohini: "रोहिणी",
  Mrigashirsha: "मृगशिरा",
  Mrigashira: "मृगशिरा",
  Ardra: "आर्द्रा",
  Punarvasu: "पुनर्वसु",
  Pushya: "पुष्य",
  Ashlesha: "आश्लेषा",
  Magha: "मघा",
  PurvaPhalguni: "पूर्वाफाल्गुनी",
  "Purva Phalguni": "पूर्वाफाल्गुनी",
  UttaraPhalguni: "उत्तराफाल्गुनी",
  "Uttara Phalguni": "उत्तराफाल्गुनी",
  Hasta: "हस्त",
  Hast: "हस्त",
  Chitra: "चित्रा",
  Swati: "स्वाती",
  Vishakha: "विशाखा",
  Anuradha: "अनुराधा",
  Jyeshta: "ज्येष्ठा",
  Jyeshtha: "ज्येष्ठा",
  Mula: "मूल",
  PurvaAshadha: "पूर्वाषाढ़ा",
  "Purva Ashadha": "पूर्वाषाढ़ा",
  UttaraAshadha: "उत्तराषाढ़ा",
  "Uttara Ashadha": "उत्तराषाढ़ा",
  Shravana: "श्रवण",
  Dhanishta: "धनिष्ठा",
  Dhanishtha: "धनिष्ठा",
  Shatabhisha: "शतभिषा",
  PurvaBhadrapada: "पूर्वाभाद्रपद",
  "Purva Bhadrapada": "पूर्वाभाद्रपद",
  UttaraBhadrapada: "उत्तराभाद्रपद",
  "Uttara Bhadrapada": "उत्तराभाद्रपद",
  Revati: "रेवती",

  // Yoga
  Vishkambha: "विष्कम्भ",
  Priti: "प्रीति",
  Ayushman: "आयुष्मान",
  Saubhagya: "सौभाग्य",
  Shobhana: "शोभन",
  Atiganda: "अतिगण्ड",
  Sukarma: "सुकर्मा",
  Dhriti: "धृति",
  Shula: "शूल",
  Ganda: "गण्ड",
  Vriddhi: "वृद्धि",
  Dhruva: "ध्रुव",
  Vyaghata: "व्याघात",
  Harshana: "हर्षण",
  Vajra: "वज्र",
  Siddhi: "सिद्धि",
  Vyatipata: "व्यतीपात",
  Variyana: "वरीयान",
  Parigha: "परिघ",
  Shiva: "शिव",
  Siddha: "सिद्ध",
  Sadhya: "साध्य",
  Shubha: "शुभ",
  Shukla: "शुक्ल",
  Brahma: "ब्रह्म",
  Indra: "इन्द्र",
  Vaidhriti: "वैधृति",

  // Karana
  Bava: "बव",
  Balava: "बालव",
  Kaulava: "कौलव",
  Taitila: "तैतिल",
  Gara: "गर",
  Garaja: "गर",
  Vanija: "वणिज",
  Vishti: "विष्टि / भद्रा",
  "Vishti / Bhadra": "विष्टि / भद्रा",
  Shakuni: "शकुनि",
  Chatushpada: "चतुष्पाद",
  Naga: "नाग",
  Kimstughna: "किंस्तुघ्न",

  // Special Yogas
  "Sarvartha Siddhi": "सर्वार्थ सिद्धि योग",
  "Sarvartha Siddhi Yoga": "सर्वार्थ सिद्धि योग",
  "Amrit Siddhi": "अमृत सिद्धि योग",
  "Amrit Siddhi Yoga": "अमृत सिद्धि योग",
  "Ravi Yoga": "रवि योग",
  "Ravi Pushya": "रवि पुष्य योग",
  "Ravi Pushya Yoga": "रवि पुष्य योग",

  // Vrats
  "Devutthana Ekadashi": "देवउठनी एकादशी",
  "Prabodhini Ekadashi": "प्रबोधिनी एकादशी",
  "Utpanna Ekadashi": "उत्पन्ना एकादशी",
  "Rama Ekadashi": "रमा एकादशी",
  "Mokshada Ekadashi": "मोक्षदा एकादशी",

  "Ganadhipa Sankashti": "गणाधिप संकष्टी चतुर्थी",
  "Sankashti Chaturthi": "संकष्टी चतुर्थी",
  "Vinayaka Chaturthi": "विनायक चतुर्थी",

  "Ravi Pradosh": "रवि प्रदोष व्रत",
  "Soma Pradosh": "सोम प्रदोष व्रत",
  "Bhauma Pradosh": "भौम प्रदोष व्रत",
  "Shukra Pradosh": "शुक्र प्रदोष व्रत",
  "Shani Pradosh": "शनि प्रदोष व्रत",

  "Masik Shivaratri": "मासिक शिवरात्रि",

  "Kartika Purnima": "कार्तिक पूर्णिमा",
  "Kartika Purnima vrat": "कार्तिक पूर्णिमा व्रत",
  "Kartika Amavasya": "कार्तिक अमावस्या",
  "Margasirsha Amavasya": "मार्गशीर्ष अमावस्या",
  "Margashirsha Amavasya": "मार्गशीर्ष अमावस्या",
  "Margasirsha Purnima": "मार्गशीर्ष पूर्णिमा",
  "Margashirsha Purnima": "मार्गशीर्ष पूर्णिमा",
  "Margasirsha Purnima vrat": "मार्गशीर्ष पूर्णिमा व्रत",
  "Margashirsha Purnima vrat": "मार्गशीर्ष पूर्णिमा व्रत",
  "Akhuratha Sankashti": "अखुरथ संकष्टी चतुर्थी",
  "Akhurath Sankashti": "अखुरथ संकष्टी चतुर्थी",
  "Akhuratha Sankashti Chaturthi": "अखुरथ संकष्टी चतुर्थी",
  "Darsha Amavasya": "दर्श अमावस्या",
};

// ======================================================
// HINDU MONTHS
// ======================================================

const monthNames = {
  Chaitra: "चैत्र",
  Vaisakha: "वैशाख",
  Vaishakha: "वैशाख",
  Jyeshtha: "ज्येष्ठ",
  Jyaistha: "ज्येष्ठ",
  Ashadha: "आषाढ़",
  Shravana: "श्रावण",
  Sravana: "श्रावण",
  Bhadrapada: "भाद्रपद",
  Asvina: "आश्विन",
  Ashvina: "आश्विन",
  Ashwin: "आश्विन",
  Kartika: "कार्तिक",
  Margasirsha: "मार्गशीर्ष",
  Margashirsha: "मार्गशीर्ष",
  Pausha: "पौष",
  Magha: "माघ",
  Phalguna: "फाल्गुन",
};

// ======================================================
// TRANSLATION HELPERS
// ======================================================

const translate = (value) =>
  hindiNames[value] || value || "—";

const translateMonth = (value) =>
  monthNames[value] || value || "—";

const translateNakshatra = (value) =>
  translate(value);

const translatePaksha = (value) => {

  const normalized = String(value || "")
    .trim()
    .toLowerCase();

  if (
    normalized === "shukla" ||
    normalized === "shukla paksha"
  ) {
    return "शुक्ल पक्ष";
  }

  if (
    normalized === "krishna" ||
    normalized === "krishna paksha"
  ) {
    return "कृष्ण पक्ष";
  }

  return translate(value);
};

const translateTithi = (entry) => {

  if (!entry) return "—";

  const name = translate(entry.name);

  return entry.paksha
    ? `${translatePaksha(entry.paksha)} ${name}`
    : name;
};

// ======================================================
// DATE AND TIME HELPERS
// ======================================================

const getISTDate = (timestamp) => {

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(timestamp));

  const get = (type) =>
    parts.find((part) => part.type === type)?.value;

  return `${get("year")}-${get("month")}-${get("day")}`;
};

const formatTime = (timestamp) => {

  if (!timestamp) return "—";

  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
};

const formatDate = (dateString) => {

  if (!dateString) return "—";

  const date = new Date(
    `${dateString}T12:00:00+05:30`
  );

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("hi-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
};

const formatDateTime = (
  timestamp,
  referenceDate
) => {

  if (!timestamp) return "—";

  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) return "—";

  const time = formatTime(timestamp);

  if (getISTDate(date) === referenceDate) {
    return time;
  }

  const dateLabel = new Intl.DateTimeFormat("hi-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
  }).format(date);

  return `${dateLabel}, ${time}`;
};

const formatEndTime = (
  timestamp,
  referenceDate
) => {

  if (!timestamp) return "—";

  const endDate = new Date(timestamp);

  if (Number.isNaN(endDate.getTime())) return "—";

  const endDateIST = getISTDate(endDate);
  const todayIST = getISTDate(Date.now());

  const time = formatTime(timestamp);

  const difference = Math.round(
    (
      new Date(
        `${endDateIST}T00:00:00+05:30`
      ).getTime() -
      new Date(
        `${referenceDate}T00:00:00+05:30`
      ).getTime()
    ) / 86400000
  );

  if (referenceDate === todayIST) {

    if (difference === 0) {
      return `आज ${time} तक`;
    }

    if (difference === 1) {
      return `कल ${time} तक`;
    }

  }

  return `${formatDateTime(
    timestamp,
    referenceDate
  )} तक`;
};

const formatRange = (
  start,
  end,
  referenceDate
) =>
  `${formatDateTime(
    start,
    referenceDate
  )} – ${formatDateTime(
    end,
    referenceDate
  )}`;

// ======================================================
// VALIDATE AND SORT DAILY TRANSITIONS
// ======================================================

const getDailyEntries = (entries, date) => {

  if (!Array.isArray(entries)) return [];

  const dayStart = new Date(
    `${date}T00:00:00+05:30`
  ).getTime();

  const dayEnd = dayStart + 86400000;

  return entries
    .filter((entry) => {

      if (!entry?.starts || !entry?.ends) {
        return false;
      }

      const start = new Date(
        entry.starts
      ).getTime();

      const end = new Date(
        entry.ends
      ).getTime();

      return (
        Number.isFinite(start) &&
        Number.isFinite(end) &&
        end > start &&
        start < dayEnd &&
        end > dayStart
      );

    })
    .sort(
      (a, b) =>
        new Date(a.starts).getTime() -
        new Date(b.starts).getTime()
    );
};

// ======================================================
// FIND ACTIVE PANCHANG ENTRY
// ======================================================

const getActiveEntry = (
  entries,
  referenceTime
) => {

  if (!Array.isArray(entries)) return null;

  const time = new Date(
    referenceTime
  ).getTime();

  if (Number.isNaN(time)) return null;

  return (
    entries.find((entry) => {

      const start = new Date(
        entry.starts
      ).getTime();

      const end = new Date(
        entry.ends
      ).getTime();

      return start <= time && time < end;

    }) || null
  );
};

// ======================================================
// REMOVE IDENTICAL VRAT RECORDS
// ======================================================

const uniqueVrats = (vrats) => {

  if (!Array.isArray(vrats)) return [];

  const seen = new Set();

  return vrats.filter((vrat) => {

    if (typeof vrat?.name !== "string") {
      return false;
    }

    const key = translate(vrat.name.trim()).toLowerCase();

    if (!key || seen.has(key)) {
      return false;
    }

    seen.add(key);

    return true;

  });
};

// ======================================================
// PANCHANG DETAILS
// ======================================================

const getVratDescription = (name) => {
  const value = String(name || "").toLowerCase();
  if (value.includes("ekadashi")) return "भगवान विष्णु को समर्पित पवित्र एकादशी व्रत।";
  if (value.includes("pradosh")) return "भगवान शिव की आराधना के लिए रखा जाने वाला प्रदोष व्रत।";
  if (value.includes("shivaratri")) return "भगवान शिव की पूजा और उपासना का पावन अवसर।";
  if (value.includes("chaturthi") || value.includes("sankashti")) return "भगवान गणेश की आराधना को समर्पित व्रत।";
  if (value.includes("amavasya")) return "अमावस्या पर स्नान, दान और पितृ स्मरण की परंपरा है।";
  if (value.includes("purnima")) return "पूर्णिमा के दिन पूजा, स्नान और दान की परंपरा है।";
  return "चयनित स्थान के पंचांग में आज सूचीबद्ध व्रत।";
};

const yogaDescriptions = {
  sarvartha_siddhi: "परंपरा के अनुसार शुभ कार्यों के लिए अनुकूल योग।",
  amrit_siddhi: "वार और नक्षत्र के संयोग से बनने वाला शुभ योग।",
  ravi_yoga: "परंपरा में शुभ माना जाने वाला सूर्य और चंद्र नक्षत्र का संयोग।",
  ravi_pushya: "रविवार और पुष्य नक्षत्र के संयोग से बनने वाला योग।",
};

function YogaTime({ timestamp, date, label }) {
  const value = timestamp ? new Date(timestamp) : null;
  if (!value || !Number.isFinite(value.getTime())) {
    return <div className={styles.yogaTime}><span>{label}</span><strong>उपलब्ध नहीं</strong></div>;
  }
  const day = getISTDate(value);
  const next = getISTDate(new Date(`${date}T00:00:00+05:30`).getTime() + 86400000);
  const relative = date === getISTDate(Date.now()) ? (day === date ? " • आज" : day === next ? " • कल" : "") : "";
  return <div className={styles.yogaTime}>
    <span>{label}{relative}</span>
    <strong>{new Intl.DateTimeFormat("en-IN", {timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hour12:true}).format(value).toUpperCase()}</strong>
    <small>{new Intl.DateTimeFormat("hi-IN", {timeZone:"Asia/Kolkata",day:"numeric",month:"long"}).format(value)}</small>
  </div>;
}

function PanchangDetails({ response, date }) {

  const [currentTime, setCurrentTime] =
    useState(() => Date.now());

  // ----------------------------------------------------
  // LIVE CLOCK
  // ----------------------------------------------------

  useEffect(() => {

    const updateClock = () => {
      setCurrentTime(Date.now());
    };

    const interval = setInterval(
      updateClock,
      30000
    );

    const handleVisibilityChange = () => {

      if (
        document.visibilityState === "visible"
      ) {
        updateClock();
      }

    };

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {

      clearInterval(interval);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

    };

  }, []);

  const data = response?.panchang;
  const transitions = response?.transitions;

  if (!data || !transitions || !date) {
    return null;
  }

  const todayIST = getISTDate(currentTime);

  const isToday = date === todayIST;

  const referenceTime = isToday
    ? currentTime
    : new Date(
        `${date}T12:00:00+05:30`
      ).getTime();

  // ====================================================
  // COMPLETE DAILY TRANSITIONS
  // ====================================================

  const tithiEntries = getDailyEntries(
    transitions.tithi,
    date
  );

  const nakshatraEntries = getDailyEntries(
    transitions.nakshatra,
    date
  );

  const yogaEntries = getDailyEntries(
    transitions.yoga,
    date
  );

  const karanaEntries = getDailyEntries(
    transitions.karana,
    date
  );

  // ====================================================
  // ACTIVE PANCHANG VALUES
  // ====================================================

  const tithi = getActiveEntry(
    tithiEntries,
    referenceTime
  );

  const nakshatra = getActiveEntry(
    nakshatraEntries,
    referenceTime
  );

  const yoga = getActiveEntry(
    yogaEntries,
    referenceTime
  );

  const karana = getActiveEntry(
    karanaEntries,
    referenceTime
  );

  const coverage = response.timing_coverage || {};

  // ====================================================
  // PANCHANG CARDS
  // ====================================================

  const details = [

    {
      label: "तिथि",
      value: translateTithi(tithi),
      end: tithi?.ends,
      active: tithi,
      entries: tithiEntries,
      complete: coverage.tithi_complete,
      translateEntry: translateTithi,
      icon: LuFlower2,
      theme: "tithi",
    },

    {
      label: "नक्षत्र",
      value: translateNakshatra(nakshatra?.name),
      end: nakshatra?.ends,
      active: nakshatra,
      entries: nakshatraEntries,
      complete: coverage.nakshatra_complete,

      translateEntry: (entry) =>
        translateNakshatra(entry.name),

      icon: LuMoon,
      theme: "nakshatra",
    },

    {
      label: "योग",
      value: translate(yoga?.name),
      end: yoga?.ends,
      active: yoga,
      entries: yogaEntries,
      complete: coverage.yoga_complete,

      translateEntry: (entry) =>
        translate(entry.name),

      icon: LuSun,
      theme: "yoga",
    },

    {
      label: "करण",
      value: translate(karana?.name),
      end: karana?.ends,
      active: karana,
      entries: karanaEntries,
      complete: coverage.karana_complete,

      translateEntry: (entry) =>
        translate(entry.name),

      icon: LuOrbit,
      theme: "karana",
    },

  ];

  // ====================================================
  // HINDU CALENDAR
  // ====================================================

  const hinduMonth = translateMonth(
    data.masa?.purnimanta ||
    data.masa?.name
  );

  const paksha = translatePaksha(
    tithi?.paksha
  );

  // ====================================================
  // TODAY'S VRATS
  // ====================================================

  const todaysVrats = uniqueVrats(
    response.todays_vrats
  );

  // ====================================================
  // UPCOMING VRATS
  // ====================================================

  const upcomingVrats = Array.isArray(
    response.upcoming_vrats
  )
    ? response.upcoming_vrats
    : [];

  // ====================================================
  // SPECIAL YOGAS
  // ====================================================

  const allowedSpecialYogas = [
    "sarvartha_siddhi",
    "amrit_siddhi",
    "ravi_yoga",
    "ravi_pushya",
  ];

  const specialYogas = (
    Array.isArray(data.day_yogas?.special_yogas)
      ? data.day_yogas.special_yogas
      : []
  ).filter((item) =>
    allowedSpecialYogas.includes(item.code)
  );

  // ====================================================
  // UI
  // ====================================================

  const dateObject = new Date(`${date}T12:00:00+05:30`);
  const datePart = (options) => new Intl.DateTimeFormat("hi-IN", { timeZone: "Asia/Kolkata", ...options }).format(dateObject);

  return (

    <div className={styles.container}>

      {/* ============================================= */}
      {/* PANCHANG DETAILS                              */}
      {/* ============================================= */}

      <div className={styles.heading}>

        <div>

          <h3>पंचांग विवरण</h3>

          <p>आज की वैदिक जानकारी</p>

        </div>

      </div>

      <div className={styles.primaryGrid}>

        {details.map((item) => {

          const Icon = item.icon;

          return (

            <div
              className={`${styles.detail} ${styles[item.theme]}`}
              key={item.label}
            >

              {/* CURRENT PANCHANG VALUE */}

              <div className={styles.detailIcon}>
                <Icon />
              </div>

              <span className={styles.label}>
                {item.label}
              </span>

              <strong>{item.value}</strong>

              {item.end && (

                <small>
                  {formatEndTime(item.end, date)}
                </small>

              )}

              {item.active && isToday && (

                <span className={styles.currentBadge}>
                  वर्तमान
                </span>

              )}

              {item.complete === false && (
                <small className={styles.transitionWarning}>समय की जानकारी अपूर्ण है।</small>
              )}
            </div>
          );
        })}
      </div>

      <section className={styles.calendarStrip} aria-label="हिन्दू मास एवं पक्ष">
        <div className={styles.calendarStripItem}>
          <LuCalendarDays aria-hidden="true" />
          <span>हिन्दू मास: <strong>{data.masa?.adhika === true ? "अधिक " : ""}{hinduMonth}</strong></span>
        </div>
        <div className={styles.calendarStripItem}>
          <LuMoon aria-hidden="true" />
          <span>पक्ष: <strong>{paksha}</strong></span>
        </div>
        <span className={styles.calendarStripNote}>पूर्णिमान्त पंचांग</span>
      </section>

      <details className={styles.dailyTransitions}>
        <summary>आज का संपूर्ण पंचांग क्रम</summary>
        <div className={styles.transitionGrid}>
          {details.map((item) => (
            <div key={item.label} className={`${styles.transitionPanel} ${styles[item.theme]}`}>
              <strong>{item.label}</strong>
              {/* COMPLETE DAILY TRANSITIONS */}

              <div className={styles.transitionList}>

                <span className={styles.transitionHeading}>

                  {isToday
                    ? "आज का क्रम"
                    : "दिन का क्रम"}

                </span>

                {item.entries.length > 0 ? (

                  item.entries.map((entry, index) => {

                    const isActive =
                      isToday &&
                      item.active?.starts === entry.starts &&
                      item.active?.ends === entry.ends;

                    return (

                      <div
                        key={`${entry.starts}-${index}`}
                        className={
                          `${styles.transitionItem} ${
                            isActive
                              ? styles.activeTransition
                              : ""
                          }`
                        }
                      >

                        <div className={styles.transitionName}>

                          {isActive && (

                            <span
                              className={styles.activeDot}
                              aria-label="वर्तमान"
                            />

                          )}

                          <span>
                            {item.translateEntry(entry)}
                          </span>

                        </div>

                        <span className={styles.transitionTime}>

                          {formatEndTime(
                            entry.ends,
                            date
                          )}

                        </span>

                      </div>

                    );

                  })

                ) : (

                  <small>
                    समय की जानकारी उपलब्ध नहीं है।
                  </small>

                )}

                {item.complete === false && (

                  <small className={styles.transitionWarning}>
                    दिन के सभी समय उपलब्ध नहीं हैं।
                  </small>

                )}

              </div>

            </div>
          ))}
        </div>
      </details>

      {/* ============================================= */}
      {/* HINDU CALENDAR                                */}
      {/* ============================================= */}



      {/* ============================================= */}
      {/* SUN AND MOON                                  */}
      {/* ============================================= */}

      <section className={styles.solarSection}>

        <div className={styles.heading}>

          <div>
            <h3>सूर्य एवं चंद्र समय</h3>
          </div>

        </div>

        <div className={styles.sunTimes}>

          <div className={styles.timeItem}>

            <span className={styles.timeIcon}>
              <LuSunrise />
            </span>

            <div>

              <span>सूर्योदय</span>

              <strong>
                {formatTime(data.sunrise)}
              </strong>

            </div>

          </div>

          <div className={styles.timeItem}>

            <span className={styles.timeIcon}>
              <LuSunset />
            </span>

            <div>

              <span>सूर्यास्त</span>

              <strong>
                {formatTime(data.sunset)}
              </strong>

            </div>

          </div>

          <div className={styles.timeItem}>

            <span className={styles.timeIcon}>
              <LuMoon />
            </span>

            <div>

              <span>चंद्रोदय</span>

              <strong>

                {data.moonrise
                  ? formatTime(data.moonrise)
                  : coverage.moonrise_complete === true
                    ? "इस दिन नहीं"
                    : "उपलब्ध नहीं"}

              </strong>

            </div>

          </div>

          <div className={styles.timeItem}>

            <span className={styles.timeIcon}>
              <LuMoonStar />
            </span>

            <div>

              <span>चंद्रास्त</span>

              <strong>

                {data.moonset
                  ? formatTime(data.moonset)
                  : coverage.moonset_complete === true
                    ? "इस दिन नहीं"
                    : "उपलब्ध नहीं"}

              </strong>

            </div>

          </div>

        </div>

      </section>

      {/* ============================================= */}
      {/* TODAY'S VRATS                                 */}
      {/* ============================================= */}



      {/* ============================================= */}
      {/* AUSPICIOUS AND INAUSPICIOUS TIMINGS            */}
      {/* ============================================= */}

      <div className={styles.observanceGrid}>
      <section className={styles.vratSection}>

        <div className={styles.heading}>

          <div>
            <h3>आज के व्रत एवं पर्व</h3>
          </div>

        </div>

        {todaysVrats.length > 0 ? (

          <div className={styles.vratList}>

            {todaysVrats.map((vrat, index) => (

              <div
                className={styles.vratItem}
                key={`${vrat.slug}-${index}`}
              >

                <div className={styles.vratArtwork} aria-hidden="true"><LuCalendarCheck /></div>
                <div className={styles.vratCopy}>
                  <span>आज का पावन व्रत</span>
                  <strong>{translate(vrat.name)}</strong>
                  <p className={styles.vratDescription}>{getVratDescription(vrat.name)}</p>
                </div>

              </div>

            ))}

          </div>

        ) : (

          <p className={styles.emptyMessage}>
            आज कोई व्रत सूचीबद्ध नहीं है।
          </p>

        )}

      </section>
      <section className={styles.upcomingVratSection}>

        <div className={styles.heading}>

          <div>

            <h3>आगामी व्रत एवं पर्व</h3>

            <p>इस महीने के आगामी व्रत</p>

          </div>

        </div>

        {upcomingVrats.length > 0 ? (

          <div className={styles.upcomingVratList} tabIndex={0} role="region" aria-label="आगामी व्रतों की सूची">

            {upcomingVrats.map((item) => (

              <div
                className={styles.upcomingVratItem}
                key={item.date}
              >

                <div className={styles.upcomingVratDate}>

                  <strong>{new Intl.DateTimeFormat("hi-IN", { timeZone: "Asia/Kolkata", day: "numeric" }).format(new Date(`${item.date}T12:00:00+05:30`))}</strong>
                  <span>{new Intl.DateTimeFormat("hi-IN", { timeZone: "Asia/Kolkata", month: "long" }).format(new Date(`${item.date}T12:00:00+05:30`))}</span>


                </div>

                <small className={styles.upcomingWeekday}>{new Intl.DateTimeFormat("hi-IN", { timeZone: "Asia/Kolkata", weekday: "long" }).format(new Date(`${item.date}T12:00:00+05:30`))}</small>
                <div className={styles.upcomingVratNames}>

                  {uniqueVrats(item.vrats).map(
                    (vrat, index) => (

                      <strong
                        key={`${vrat.slug}-${index}`}
                      >

                        {translate(vrat.name)}

                      </strong>

                    )
                  )}



                </div>

              </div>

            ))}

          </div>

        ) : (

          <p className={styles.emptyMessage}>
            इस महीने कोई अन्य व्रत सूचीबद्ध नहीं है।
          </p>

        )}

      </section>
      </div>


      <PanchangMuhurat
        response={response}
        date={date}
      />

      {/* ============================================= */}
      {/* SPECIAL YOGAS                                 */}
      {/* ============================================= */}

      <section className={styles.specialYogaSection}>
        <div className={styles.heading}><h3>विशेष योग</h3></div>
        {specialYogas.length > 0 ? (
          <div className={styles.specialYogaList}>
            {specialYogas.map((item, index) => (
              <div className={styles.specialYogaItem} key={`${item.code}-${index}`}>
                <div className={styles.yogaHeader}>
                  <span className={styles.yogaIcon}><LuSparkles aria-hidden="true" /></span>
                  <div><h4>{translate(item.name)}</h4><p>{yogaDescriptions[item.code]}</p></div>
                </div>
                {Array.isArray(item.spans) && item.spans.length ? item.spans.map((span, spanIndex) => (
                  <div className={styles.yogaRange} key={spanIndex}>
                    <YogaTime timestamp={span?.starts} date={date} label="प्रारंभ" />
                    <span className={styles.yogaArrow} aria-hidden="true">→</span>
                    <YogaTime timestamp={span?.ends} date={date} label="समाप्ति" />
                  </div>
                )) : <small>समय की जानकारी उपलब्ध नहीं है।</small>}
              </div>
            ))}
          </div>
        ) : <p className={styles.emptyMessage}>आज कोई विशेष योग सूचीबद्ध नहीं है।</p>}
      </section>
      <footer className={styles.panchangFootnote}>
        <div className={styles.footnoteText}><LuInfo aria-hidden="true" /><p>पंचांग की जानकारी चयनित स्थान और भारतीय समय (IST) के अनुसार प्रदान की जाती है। शुभ एवं अशुभ समय सूर्योदय, सूर्यास्त, नक्षत्र और पारंपरिक पंचांग गणनाओं पर आधारित हैं। विभिन्न पंचांगों में समय का थोड़ा अंतर संभव है।</p></div>
      </footer>

      {/* ============================================= */}
      {/* UPCOMING VRATS                                */}
      {/* ============================================= */}


    </div>

  );

}

export default PanchangDetails;