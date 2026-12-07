import {
  useState,
  useEffect,
  useRef,
  useContext,
  useCallback,
} from "react";

import { supabase } from "../../supabaseClient";

import {
  LuMapPin,
  LuCalendarDays,
} from "react-icons/lu";

import styles from "./Panchang.module.css";

import CitySelector from "./CitySelector";
import PanchangDetails from "./PanchangDetails";

import CityContext from "../../context/CityContext";

// ======================================================
// GET TODAY'S DATE IN INDIA
// ======================================================

const getTodayIST = () => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const get = (type) =>
    parts.find((part) => part.type === type)?.value;

  return `${get("year")}-${get("month")}-${get("day")}`;
};

// ======================================================
// DEFAULT CITY
// ======================================================

const DEFAULT_CITY = {
  id: 382,
  city: "Chandigarh",
  state: "Chandigarh",
  latitude: 30.7334421,
  longitude: 76.7797143,
};

// ======================================================
// PANCHANG
// ======================================================

function Panchang() {

  const [panchangData, setPanchangData] =
    useState(null);

  const [selectedDate, setSelectedDate] =
    useState(getTodayIST);

  // ----------------------------------------------------
  // SHARED CITY
  // ----------------------------------------------------

  const {
    selectedCity,
    setSelectedCity,
  } = useContext(CityContext);

  const activeCity = selectedCity || DEFAULT_CITY;

  const locationId = Number(activeCity.id);

  // ----------------------------------------------------
  // STATUS
  // ----------------------------------------------------

  const [loading, setLoading] =
    useState(false);

  const [errorMessage, setErrorMessage] =
    useState("");

  // ----------------------------------------------------
  // REFS
  // ----------------------------------------------------

  const requestId = useRef(0);

  // ====================================================
  // FETCH PANCHANG
  // ====================================================

  const fetchPanchang = useCallback(
    async (cityId, date) => {

      if (
        !Number.isSafeInteger(cityId) ||
        cityId <= 0
      ) {
        setErrorMessage(
          "कृपया सही शहर चुनें।"
        );
        return;
      }

      const currentRequest =
        ++requestId.current;

      setLoading(true);

      setErrorMessage("");

      setPanchangData(null);

      try {

        const { data, error } =
          await supabase.functions.invoke(
            "get-panchang-v2",
            {
              body: {
                location_id: cityId,
                date: date,
              },
            }
          );

        // Ignore older requests

        if (
          currentRequest !==
          requestId.current
        ) {
          return;
        }

        if (error) {
          throw error;
        }

        // Validate the new backend response

        if (
          data?.success !== true ||
          !data?.panchang?.sunrise ||
          !data?.panchang?.sunset ||
          !data?.transitions ||
          data?.date !== date
        ) {
          throw new Error(
            "Invalid Panchang response"
          );
        }

        setPanchangData(data);

      } catch (error) {

        if (
          currentRequest !==
          requestId.current
        ) {
          return;
        }

        console.error(
          "Panchang error:",
          error
        );

        setErrorMessage(
          "पंचांग लोड नहीं हो सका। कृपया पुनः प्रयास करें।"
        );

      } finally {

        if (
          currentRequest ===
          requestId.current
        ) {
          setLoading(false);
        }

      }

    },
    []
  );

  // ====================================================
  // CITY SELECTED
  // ====================================================

  const handleCitySelect = (city) => {

    setSelectedCity(city);

  };

  // ====================================================
  // FETCH WHEN CITY OR DATE CHANGES
  // ====================================================

  useEffect(() => {

    fetchPanchang(
      locationId,
      selectedDate
    );

    return () => {
      requestId.current += 1;
    };

  }, [
    locationId,
    selectedDate,
    fetchPanchang,
  ]);

  // ====================================================
  // AUTO REFRESH WHEN INDIA DATE CHANGES
  // ====================================================

  useEffect(() => {

    const updateDate = () => {

      const today = getTodayIST();

      setSelectedDate((previousDate) =>
        previousDate === today
          ? previousDate
          : today
      );

    };

    const interval = setInterval(
      updateDate,
      60000
    );

    // Refresh when the visitor returns to the page

    const handleVisibilityChange = () => {

      if (
        document.visibilityState === "visible"
      ) {
        updateDate();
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

  // ====================================================
  // UI
  // ====================================================

  return (

    <section className={styles.panchang}>

      {/* TOP PANEL */}

      <div className={styles.topPanel}>

        {/* CITY */}

        <div className={styles.cityPanel}>

          <div className={styles.panelIcon}>
            <LuMapPin />
          </div>

          <div className={styles.panelContent}>

            <span className={styles.panelLabel}>
              अपना शहर चुनें
            </span>

            <CitySelector
              selectedCity={activeCity}
              onCitySelect={handleCitySelect}
            />

          </div>

        </div>

        {/* DATE */}

        <div className={styles.datePanel}>

          <div className={styles.dateIcon}>
            <LuCalendarDays />
          </div>

          <div>

            <span className={styles.panelLabel}>
              आज की तिथि
            </span>

            <h2>

              {new Intl.DateTimeFormat(
                "hi-IN",
                {
                  timeZone: "Asia/Kolkata",
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }
              ).format(
                new Date(
                  `${selectedDate}T12:00:00+05:30`
                )
              )}

            </h2>

            <p className={styles.locationText}>
              {activeCity.city}, {activeCity.state}
            </p>

          </div>

        </div>

      </div>

      {/* LOADING */}

      {loading && (

        <div className={styles.status}>
          पंचांग लोड हो रहा है...
        </div>

      )}

      {/* ERROR */}

      {errorMessage && (

        <div
          className={styles.error}
          role="alert"
        >
          {errorMessage}
        </div>

      )}

      {/* PANCHANG DETAILS */}

      {!loading && panchangData && (

        <PanchangDetails
          response={panchangData}
          date={selectedDate}
        />

      )}

      {/* EMPTY STATE */}

      {!loading &&
        !panchangData &&
        !errorMessage && (

          <div className={styles.emptyState}>
            अपने शहर का पंचांग देखने के लिए ऊपर शहर चुनें।
          </div>

        )}

    </section>

  );

}

export default Panchang;