// useAyat.js
import { useState, useEffect, useCallback, useRef } from "react";

const API_URL = "https://www.alquran.store.cv/api";

export function useAyat() {
  const [ayat, setAyat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const ctrlRef = useRef(null);

  const fetchAyat = useCallback(async () => {
    ctrlRef.current?.abort();                 // আগের request বাতিল
    const controller = new AbortController();
    ctrlRef.current = controller;

    setLoading(true);
    setError("");
    try {
      const res = await fetch(API_URL, { cache: "no-store", signal: controller.signal });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      setAyat(Array.isArray(data) ? data[0] : data);
    } catch (e) {
      if (e.name !== "AbortError") setError("আয়াত লোড করা যায়নি");
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAyat();
    return () => ctrlRef.current?.abort();
  }, [fetchAyat]);

  return { ayat, loading, error, refresh: fetchAyat };
}