import React, { useState, useEffect } from "react";
import { useLanguage } from "../i18n/LanguageContext";

const Calender = () => {
  const { t } = useLanguage();
  const locale = t("locale");
  const [dateTime, setDateTime] = useState({ date: "", time: "" });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const dateOptions = {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric",
      };
      const timeOptions = {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      };

      setDateTime({
        date: now.toLocaleDateString(locale, dateOptions),
        time: now.toLocaleTimeString(locale, timeOptions),
      });
    }, 1000);

    return () => clearInterval(interval); // cleanup on unmount
  }, [locale]);

  return (
    <div
      id="calendar"
      className="bg-sky-800/20 border-gray-800 w-[90%] rounded-ui "
    >
      <p id="date" className="text-[var(--text-muted)] ">
        {dateTime.date}
      </p>
      <p id="time" className="text-[var(--text-muted)] ">
        {dateTime.time}
      </p>
    </div>
  );
};

export default Calender;
