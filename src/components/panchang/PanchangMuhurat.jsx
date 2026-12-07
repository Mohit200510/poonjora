import React from "react";
import { LuInfo, LuCircleCheck, LuCircleMinus, LuClock3, LuBan, LuSunrise, LuSun, LuMoon } from "react-icons/lu";
import styles from "./PanchangMuhurat.module.css";

const getISTDate = (timestamp) => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date(timestamp));
  const get = (type) => parts.find((part) => part.type === type)?.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
};

const formatTime = (timestamp, referenceDate) => {
  if (!timestamp) return "—";
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return "—";
  const time = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true,
  }).format(date);
  if (getISTDate(date) === referenceDate) return time;
  const dateLabel = new Intl.DateTimeFormat("hi-IN", {
    timeZone: "Asia/Kolkata", day: "numeric", month: "short",
  }).format(date);
  return `${dateLabel}, ${time}`;
};

const formatRange = (interval, date) => {
  if (!interval?.starts || !interval?.ends) return "उपलब्ध नहीं";
  const start = new Date(interval.starts).getTime();
  const end = new Date(interval.ends).getTime();
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return "उपलब्ध नहीं";
  return `${formatTime(interval.starts, date)} – ${formatTime(interval.ends, date)}`;
};

const normalizeTimings = (value) => Array.isArray(value) ? value : value ? [value] : [];

function MuhuratRow({ item, date }) {
  const Icon = item.icon;
  const timings = normalizeTimings(item.timings);
  return (
    <div className={`${styles.timingRow} ${item.unavailable ? styles.unavailable : ""}`}>
      <div className={styles.rowLabel}>
        <Icon className={styles.rowIcon} aria-hidden="true" />
        <div className={styles.labelContent}>
          <span className={styles.label}>{item.label}</span>
          <small>{item.note}</small>
        </div>
      </div>
      <div className={styles.timings}>
        {timings.length ? timings.map((interval, index) => (
          <strong key={index}>{formatRange(interval, date)}</strong>
        )) : <strong>{item.emptyText || "उपलब्ध नहीं"}</strong>}
        {item.complete === false && <small className={styles.coverageWarning}>समय की जानकारी अपूर्ण हो सकती है।</small>}
      </div>
    </div>
  );
}

function MuhuratPanel({ title, subtitle, icon: Icon, items, date, theme }) {
  return (
    <section className={`${styles.panel} ${styles[theme]}`}>
      <div className={styles.panelHeader}>
        <Icon aria-hidden="true" />
        <div><h4>{title}</h4><p>{subtitle}</p></div>
      </div>
      <div className={styles.panelBody}>
        {items.map((item) => <MuhuratRow key={item.label} item={item} date={date} />)}
      </div>
    </section>
  );
}

function PanchangMuhurat({ response, date }) {
  if (!response || !date) return null;
  const auspicious = response.auspicious_timings;
  const inauspicious = response.inauspicious_timings;
  const coverage = response.timing_coverage || {};
  if (!auspicious || !inauspicious) return null;
  const isWednesday = response.panchang?.weekday === "Wednesday";
  const auspiciousMuhurats = [
    { label: "अभिजित मुहूर्त", timings: auspicious.abhijit_muhurat, icon: LuCircleCheck,
      unavailable: isWednesday, emptyText: isWednesday ? "बुधवार को उपलब्ध नहीं" : "उपलब्ध नहीं",
      note: isWednesday ? "बुधवार को शुभ नहीं माना जाता" : "परंपरागत शुभ समय" },
    { label: "ब्रह्म मुहूर्त", timings: auspicious.brahma_muhurat, icon: LuSunrise,
      note: "ध्यान, साधना एवं प्रार्थना के लिए उपयुक्त" },
    { label: "अमृत काल", timings: auspicious.amrit_kaal, icon: LuSun,
      complete: coverage.amrit_kaal_complete,
      emptyText: coverage.amrit_kaal_complete === true ? "इस दिन अमृत काल नहीं है" : "उपलब्ध नहीं",
      note: "नक्षत्र आधारित शुभ अवधि" },
  ];
  const inauspiciousMuhurats = [
    { label: "राहुकाल", timings: inauspicious.rahu_kaal, icon: LuCircleMinus, note: "नए शुभ कार्यों से बचने की परंपरा" },
    { label: "यमगण्ड काल", timings: inauspicious.yamaganda, icon: LuClock3, note: "परंपरागत अशुभ अवधि" },
    { label: "गुलिक काल", timings: inauspicious.gulika_kaal, icon: LuBan, note: "परंपरा के अनुसार महत्व" },
    { label: "दुर्मुहूर्त", timings: inauspicious.dur_muhurat, icon: LuCircleMinus,
      complete: coverage.dur_muhurat_complete, note: "शुभ कार्यों के लिए वर्जित मानी जाने वाली अवधि" },
    { label: "वर्ज्यम", timings: inauspicious.varjyam, icon: LuMoon,
      complete: coverage.varjyam_complete,
      emptyText: coverage.varjyam_complete === true ? "इस दिन वर्ज्यम नहीं है" : "उपलब्ध नहीं",
      note: "नक्षत्र आधारित वर्जित अवधि" },
  ];
  return (
    <section className={styles.container}>
      <div className={styles.heading}><h3>आज के मुहूर्त</h3></div>
      <div className={styles.panels}>
        <MuhuratPanel title="शुभ मुहूर्त" subtitle="परंपरागत शुभ अवधियाँ" icon={LuSun} items={auspiciousMuhurats} date={date} theme="auspicious" />
        <MuhuratPanel title="अशुभ समय" subtitle="परंपरागत अशुभ अवधियाँ" icon={LuClock3} items={inauspiciousMuhurats} date={date} theme="inauspicious" />
      </div>
      <div className={styles.infoNote}>
        <LuInfo className={styles.infoIcon} aria-hidden="true" />
        <p><strong>कृपया ध्यान दें:</strong>{" "}पंचांग की जानकारी चयनित स्थान और भारतीय समय (IST) के अनुसार प्रदान की जाती है। शुभ एवं अशुभ समय सूर्योदय, सूर्यास्त, नक्षत्र और पारंपरिक पंचांग गणनाओं पर आधारित हैं। विभिन्न पंचांगों में समय का थोड़ा अंतर संभव है।</p>
      </div>
      <div className={styles.attribution}>
        <span>पंचांग डेटा स्रोत</span>
        <span><a href="https://apiforastrology.com/" target="_blank" rel="noopener noreferrer">API for Astrology</a>{" एवं पूंजोरा की पंचांग गणनाएँ"}</span>
      </div>
    </section>
  );
}
export default PanchangMuhurat;
