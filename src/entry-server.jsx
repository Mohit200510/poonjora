
import React from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { Flower2 } from "lucide-react";

import FestivalTabSections from "./pages/festivalDetails/FestivalTabSections";
import styles from "./pages/festivalDetails/FestivalDetails.module.css";

const IMAGE_BASE =
  "https://cffhhqqkcrcxxivilosk.supabase.co/storage/v1/object/public/festival-images/common";

const COMMON_IMAGES = {
  about: `${IMAGE_BASE}/diwali-about-art.webp`,
  significance: `${IMAGE_BASE}/diwali-significance-art.webp`,
  vidhi: `${IMAGE_BASE}/diwali-vidhi.webp`,
  samagri: `${IMAGE_BASE}/diwali-samagri.webp`,
  katha: `${IMAGE_BASE}/diwali-katha.webp`,
  mantra: `${IMAGE_BASE}/diwali-mantra.webp`,
  traditions: `${IMAGE_BASE}/diwali-traditions.webp`,
  faq: `${IMAGE_BASE}/diwali-faq.webp`,
};

const SECTIONS = [
  "vidhi",
  "samagri",
  "timings",
  "katha",
  "mantra",
  "traditions",
  "faq",
];

export function renderFestivalSections(
  content,
  language = "en",
  year
) {
  if (!content?.title) {
    throw new Error("Festival content or title is missing.");
  }

  if (!["en", "hi"].includes(language)) {
    throw new Error(`Unsupported festival language: ${language}`);
  }

  const isHindi = language === "hi";

  const fullTitle = content.alternate
    ? `${content.title} (${content.alternate})`
    : content.title;

  const aartis = Array.isArray(
    content.sections?.mantra?.aartis
  )
    ? content.sections.mantra.aartis
    : [];

  const muhurat =
    content.sections?.muhurat?.[String(year)];

  const hasApprovedTimings =
    muhurat?.status === "approved" &&
    (
      (
        muhurat.type === "static" &&
        Array.isArray(muhurat.items) &&
        muhurat.items.length > 0
      ) ||
      (
        muhurat.type !== "static" &&
        Array.isArray(muhurat.cities) &&
        muhurat.cities.length > 0
      )
    );

  return renderToString(
    <MemoryRouter>
      <article
        lang={language}
        aria-label={
          isHindi
            ? `${content.title} की संपूर्ण जानकारी`
            : `${content.title} festival guide`
        }
      >
        {/* Festival Hero */}
        <section className={styles.hero}>

          {content.artwork?.left && (
            <img
              src={content.artwork.left}
              className={styles.heroLeft}
              alt=""
              aria-hidden="true"
            />
          )}

          {content.artwork?.right && (
            <img
              src={content.artwork.right}
              className={styles.heroRight}
              alt=""
              aria-hidden="true"
            />
          )}

          <div className={styles.heroCopy}>
            <h1>{fullTitle}</h1>

            {content.subtitle && (
              <p>{content.subtitle}</p>
            )}
          </div>

        </section>

        {/* Overview and Significance */}
        <section
          id="festival-section-overview"
          className={styles.scrollSection}
          aria-label={
            isHindi ? "पर्व का परिचय" : "Festival overview"
          }
        >
          <div className={styles.overview}>
            <div className={styles.overviewRow}>
              <section className={styles.about}>

                <div className={styles.heading}>
                  <Flower2 />

                  <h2>
                    {isHindi
                      ? `${content.title} का परिचय`
                      : `About ${content.title}`}
                  </h2>
                </div>

                <p className={styles.aboutCopy}>
                  {content.description}
                </p>

                <div className={styles.significance}>
                  <img
                    src={COMMON_IMAGES.significance}
                    alt=""
                    className={styles.significanceImage}
                  />

                  <div>
                    <h3>
                      {isHindi ? "धार्मिक महत्व" : "Significance"}
                    </h3>

                    <p>{content.significance}</p>
                  </div>
                </div>

                <img
                  src={COMMON_IMAGES.about}
                  alt=""
                  className={styles.aboutDecoration}
                />

              </section>
            </div>
          </div>
        </section>

        {/* Festival Editorial Sections */}
        {SECTIONS.map((section) => {

          // Include only approved Muhurat data.
          if (
            section === "timings" &&
            !hasApprovedTimings
          ) {
            return null;
          }

          return (
            <section
              key={section}
              id={`festival-section-${section}`}
              className={styles.scrollSection}
            >
              <FestivalTabSections
                activeTab={section}
                content={content}
                language={language}
                year={year}
              />

              {/* Complete Aarti content for prerendering */}
              {section === "mantra" &&
                aartis.length > 0 && (
                  <section aria-labelledby="festival-aarti-heading">

                    <h3 id="festival-aarti-heading">
                      {isHindi
                        ? `${content.title} की आरती`
                        : `${content.title} Aarti`}
                    </h3>

                    {aartis.map((entry, index) => (
                      <article key={index}>

                        <h4>{entry.title}</h4>

                        <p style={{ whiteSpace: "pre-line" }}>
                          {entry.text}
                        </p>

                        {entry.meaning && (
                          <p>{entry.meaning}</p>
                        )}

                        {entry.source && (
                          <small>
                            {isHindi ? "स्रोत: " : "Source: "}
                            {entry.source}
                          </small>
                        )}

                      </article>
                    ))}

                  </section>
                )}

            </section>
          );
        })}

      </article>
    </MemoryRouter>
  );
}
