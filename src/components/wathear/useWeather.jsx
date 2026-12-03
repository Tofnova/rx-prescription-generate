import { useEffect, useState } from "react";

export default function useWeather(lat = 24.134, lon = 89.264) {
  const [weather, setWeather] = useState({
    temperature: "--",
    windspeed: "--",
    humidity: "--",
    desc: "Loading...",
  });

  useEffect(() => {
    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m&timezone=auto`
    )
      .then((res) => res.json())
      .then((data) => {
        const c = data.current_weather;

        let desc = "পরিষ্কার আকাশ";
        if (c.weathercode > 2) desc = "মেঘলা";
        if (c.weathercode > 50) desc = "বৃষ্টি";

        const today = c.time.split("T")[0]; // লোকাল তারিখ
        const h = data.hourly.relativehumidity_2m.filter((_, i) =>
          data.hourly.time[i].startsWith(today)
        );
        const humidity = h.length
          ? Math.round(h.reduce((a, b) => a + b, 0) / h.length)
          : "--";

        setWeather({
          temperature: c.temperature,
          windspeed: c.windspeed,
          humidity,
          desc,
        });
      })
      .catch((err) => {
        console.error("API Error:", err);
        setWeather((w) => ({ ...w, desc: "ডেটা লোড হয়নি" }));
      });
  }, [lat, lon]);

  return weather;
}