import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserPlus, FaNotesMedical } from "react-icons/fa6";
import { LiaFilePrescriptionSolid } from "react-icons/lia";
import { GiMedicinePills } from "react-icons/gi";
import SiteName from "../hooks/SiteName";
import { useClinicData } from "../hooks/getjson/useClinicData";
import { Stat, Bars, Donut } from "../components/dashboard/Charts";
import useWeather from "../components/wathear/useWeather";
import { useAyat } from "../components/islam/useAyat";
import { IoReload } from "react-icons/io5";


const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const two = (n) => String(n).padStart(2, "0");
const parseJ = (s, f) => { try { return typeof s === "string" ? JSON.parse(s) : s ?? f; } catch { return f; } };
const clean = (s) => String(s ?? "").replace(/\u00a0/g, " ").trim();
// notes kokhono array, kokhono string (apnar form e string) – dutoi cholbe
const notesOf = (n) => (Array.isArray(n) ? n : String(n || "").split("\n")).map(clean).filter(Boolean);

function tally(list) {
  const m = {}, d = {};
  list.forEach((k) => { const o = clean(k), l = o.toLowerCase(); if (!l) return; d[l] ??= o; m[l] = (m[l] || 0) + 1; });
  return Object.entries(m).sort((a, b) => b[1] - a[1]).map(([k, n]) => [d[k], n]);
}

function DayLine({ data }) {
  const [hi, setHi] = useState(0);
  const [show, setShow] = useState(false);
  const n = data.length;
  const W = 640, H = 260, L = 40, R = 30, T = 30, B = 34;
  const C = "#4355f5";
  const rawMax = Math.max(1, ...data.map((d) => d.v));
  const step = Math.max(1, Math.ceil(rawMax / 5));
  const max = step * Math.ceil(rawMax / step);
  const x = (i) => L + (i / Math.max(1, n - 1)) * (W - L - R);
  const y = (v) => H - B - (v / max) * (H - T - B);
  const pts = data.map((d, i) => [x(i), y(d.v), d.v]);

  let line = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const lo = Math.min(p1[1], p2[1]), up = Math.max(p1[1], p2[1]);
    const cl = (v) => Math.min(up, Math.max(lo, v));
    line += `C${p1[0] + (p2[0] - p0[0]) / 6},${cl(p1[1] + (p2[1] - p0[1]) / 6)} ${p2[0] - (p3[0] - p1[0]) / 6},${cl(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]},${p2[1]}`;
  }
  const area = `${line}L${pts[n - 1][0]},${H - B}L${pts[0][0]},${H - B}Z`;
  const ticks = Array.from({ length: max / step + 1 }, (_, i) => i * step);
  const txt = { fontSize: 11, fill: "currentColor", opacity: 0.7 };
  const hp = pts[hi];
  const tw = 116, th = 48;
  const tx = Math.min(Math.max(hp[0] + 12, L), W - R - tw);
  const ty = Math.max(hp[1] - th - 14, 4);
  const bw = (W - L - R) / Math.max(1, n - 1);

  return (
    <svg className="dLine" viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", display: "block" }}>
      <defs>
        <linearGradient id="dGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={C} stopOpacity="0.22" />
          <stop offset="100%" stopColor={C} stopOpacity="0" />
        </linearGradient>
      </defs>

      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="currentColor" strokeOpacity="0.12" />
          <text x={L - 8} y={y(t) + 4} textAnchor="end" style={txt}>{t}</text>
        </g>
      ))}

      {data.map((d, i) => (
        <text key={d.full} x={x(i)} y={H - 12} textAnchor="middle"
          style={{ ...txt, opacity: i === n - 1 || (show && hi === i) ? 1 : 0.7, fontWeight: i === n - 1 || (show && hi === i) ? 700 : 400, transition: "opacity .2s" }}>
          {d.label}
        </text>
      ))}

      <line className={"dguide" + (show ? " on" : "")} x1={0} x2={0} y1={T - 8} y2={H - B}
        stroke="currentColor" strokeOpacity="0.35" strokeDasharray="3 3"
        style={{ transform: `translateX(${hp[0]}px)` }} />

      <path className="darea" d={area} fill="url(#dGrad)" />
      <path className="dpath" d={line} pathLength="1" fill="none" stroke={C} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      {pts.map(([px, py, v], i) => {
        const w = String(v).length * 7 + 10;
        const on = show && hi === i;
        return (
          <g key={i}>
            <g className={"dbadge" + (on ? " on" : "")}>
              <rect x={px - w / 2} y={py - 24} width={w} height={15} rx={3} fill={C} />
              <text x={px} y={py - 13} textAnchor="middle" style={{ fontSize: 11, fontWeight: 700, fill: "#fff" }}>{v}</text>
            </g>
            <circle className={"dpt" + (on ? " on" : "")} cx={px} cy={py} r={3.5} fill="#fff" stroke={C} strokeWidth="2" />
          </g>
        );
      })}

      {data.map((d, i) => (
        <rect key={d.full} x={x(i) - bw / 2} y={T - 8} width={bw} height={H - B - T + 8} fill="transparent"
          onMouseEnter={() => { setHi(i); setShow(true); }} onMouseLeave={() => setShow(false)}
          onTouchStart={() => { setHi(i); setShow(true); }} />
      ))}

      <g className={"dtip" + (show ? " on" : "")} pointerEvents="none" style={{ transform: `translate(${tx}px, ${ty}px)` }}>
        <rect width={tw} height={th} rx={5} fill="#fff" stroke="#d5d9e0" />
        <text x={10} y={18} style={{ fontSize: 11, fill: "#555" }}>{data[hi].full}</text>
        <circle cx={14} cy={34} r={4} fill={C} />
        <text x={24} y={38} style={{ fontSize: 11, fill: "#333" }}>
          Patients: <tspan fontWeight="700">{hp[2]}</tspan>
        </text>
      </g>
    </svg>
  );
}
function Now() {
  const [t, setT] = useState(new Date());
  useEffect(() => { const id = setInterval(() => setT(new Date()), 1000); return () => clearInterval(id); }, []);
  return (
    <div className="dNow">
      <b>{t.toLocaleTimeString("en-US")}</b>
      <span>{t.toLocaleDateString("bn-BD", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</span>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const { loading, error, data, reload } = useClinicData();

  const s = useMemo(() => {
    if (!data) return null;
    const { users, records, medicine } = data;
    const now = new Date();
    const key = (d) => `${d.getFullYear()}-${two(d.getMonth() + 1)}`;
    const week = Array.from({ length: 22 }, (_, i) => ({ dt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - (21 - i)), set: new Set() }));
    const wkIdx = {};
    week.forEach((w, i) => { wkIdx[`${w.dt.getFullYear()}-${w.dt.getMonth() + 1}-${w.dt.getDate()}`] = i; });
    const mon = {}, wd = DAYS.map((d) => [d, 0]);
    const recs = records.map((r) => {
      const [d, m, y] = String(r.date || "").split("/").map(Number);
      if (d && m && y) {
        mon[`${y}-${two(m)}`] = (mon[`${y}-${two(m)}`] || 0) + 1;
        wd[new Date(y, m - 1, d).getDay()][1]++;
        const wi = wkIdx[`${y}-${m}-${d}`];
        if (wi != null) week[wi].set.add(r.userNumber);
      }
      return { ...r, _m: parseJ(r.medicineData, []), _x: parseJ(r.cc_oe_avd_xry, {}) };
    });
    const visits = {};
    recs.forEach((r) => { visits[r.userNumber] = (visits[r.userNumber] || 0) + 1; });
    const byNum = Object.fromEntries(users.map((u) => [u.number, u]));
    const today = `${two(now.getDate())}/${two(now.getMonth() + 1)}/${now.getFullYear()}`;
    const cur = mon[key(now)] || 0;
    const prev = mon[key(new Date(now.getFullYear(), now.getMonth() - 1, 1))] || 0;
    const ages = { "0–12": 0, "13–19": 0, "20–39": 0, "40–59": 0, "60+": 0 };
    users.forEach((u) => { const a = +u.age; ages[a <= 12 ? "0–12" : a <= 19 ? "13–19" : a <= 39 ? "20–39" : a <= 59 ? "40–59" : "60+"]++; });
    const g = (id) => users.filter((u) => String(u.sex) === id).length;
    return {
      patients: users.length, records: recs.length, medicines: medicine.length,
      today: recs.filter((r) => r.date === today).length, cur, prev,
      ret: users.length ? Math.round((Object.keys(visits).filter((n) => visits[n] > 1).length / users.length) * 100) : 0,
      avg: recs.length ? (recs.reduce((a, r) => a + r._m.length, 0) / recs.length).toFixed(1) : "0",
      gender: [
        { label: "Male", value: g("1"), color: "var(--blue)" },
        { label: "Female", value: g("2"), color: "var(--pink)" },
        { label: "Other", value: g("3"), color: "var(--amber)" },
      ].filter((p) => p.value > 0),
      ages: Object.entries(ages),
      days: week.map((w) => ({
        label: `${two(w.dt.getDate())}`,
        full: `${w.dt.getFullYear()}-${two(w.dt.getMonth() + 1)}-${two(w.dt.getDate())}`,
        v: w.set.size,
      })),
      wd,
      months: Object.entries(mon).sort().slice(-8).map(([k, n]) => { const [y, mo] = k.split("-"); return [`${MON[+mo - 1]} ${y}`, n]; }),
      meds: tally(recs.flatMap((r) => r._m.map((m) => m.medicine))).slice(0, 6),
      treat: tally(recs.flatMap((r) => notesOf(r._x?.avd?.notes))).slice(0, 6),
      recent: [...recs].sort((a, b) => b.id - a.id).slice(0, 6).map((r) => ({
        id: r.id, date: r.date, num: r.userNumber, name: byNum[r.userNumber]?.name || "—",
        cc: notesOf(r._x?.cc?.notes)[0] || "", rx: r._m.length,
      })),
    };
  }, [data]);

  const delta = s && s.prev ? `${s.cur >= s.prev ? "▲" : "▼"} ${Math.abs(Math.round(((s.cur - s.prev) / s.prev) * 100))}% vs last month` : "";
  const actions = [
    ["New prescription", "/prescription", <LiaFilePrescriptionSolid />],
    ["Add patient", "/insert/users", <FaUserPlus />],
    ["Records", "/insert/records", <FaNotesMedical />],
    ["Medicine", "/insert/medicine", <GiMedicinePills />],
  ];
  const { temperature, desc, windspeed, humidity } = useWeather();
  const { ayat, refresh, loadingx, errorx } = useAyat();
  return (
    <div className="dash">
      <header className="dHead">
        <div>
          <h1><SiteName /></h1>
          <p>Dashboard</p>
        </div>
        <Now />
      </header>

      <div className="dActions">
        {actions.map(([l, to, ic]) => (
          <button key={to} onClick={() => navigate(to)}>{ic}<span>{l}</span></button>
        ))}
      </div>

      {error && (
        <div className="dCard dErr">
          <b>Data load hoy nai.</b> <span>{error}</span>
          <button onClick={reload}>Retry</button>
        </div>
      )}
      {loading && !s && <p className="dHint dCenter">Loading…</p>}

      {s && (
        <>
          <div className="dCard dGrid">

            {loadingx && "লোড হচ্ছে..."}
            {errorx && errorx}
            {ayat && (
              <div className="ayter">

                <div className="rount">
                  <p>
                    {ayat.ayat_arbic}
                  </p>
                  <div className="toupe"></div>
                  <p>
                    {ayat.ayat_bangla}
                  </p>
                </div>

                <div className="flex beet">
                  <div className="flex center medel titix e1">
                    সূরা {ayat.sura} - আয়াত {ayat.ayat_no} ({ayat.suara_no}:{ayat.ayat_no})
                  </div>
                  <div className="flex center medel titix e2">
                   <div onClick={refresh} disabled={loading} className="flex center medel pointer padding">
                    {loading ? "লোড হচ্ছে..." : <IoReload />}
                   
                   </div>
                  </div>

                </div>


              </div>
            )}

          </div>
          <div className="dStats">
            <Stat value={s.patients} label="Patients" />
            <Stat value={s.records} label="Records" />
            <Stat value={s.today} label="Today" />
            <Stat value={s.cur} label="This month" sub={delta} />
            <Stat value={`${s.ret}%`} label="Returning patients" />
            <Stat value={s.avg} label="Avg medicines / Rx" />
            <Stat value={temperature} cli={'°C'} label={desc} sub={"বাতাস: " + windspeed + " km/h ㅤㅤㅤㅤআর্দ্রতা: " + humidity + "%"} />
          </div>

          <div className="dCard dWide dGrid">
            <div>
              <h2>Last 20 days – patients per day</h2>
              <DayLine data={s.days} />
            </div>
          </div>

          <div className="dGrid">
            <div className="dCard"><h2>Gender</h2><Donut parts={s.gender} /></div>
            <div className="dCard"><h2>Age groups</h2><Bars items={s.ages} /></div>
            <div className="dCard"><h2>Records per month</h2><Bars items={s.months} /></div>
            <div className="dCard"><h2>Busiest weekdays</h2><Bars items={s.wd} /></div>
            <div className="dCard"><h2>Top medicines</h2><Bars items={s.meds} /></div>
            <div className="dCard"><h2>Common treatments (A/D)</h2><Bars items={s.treat} /></div>
          </div>

          <div className="dGrid two">
            <div className="dCard">
              <h2>Recent records</h2>
              {s.recent.length ? (
                <table className="dTable">
                  <thead><tr><th>Date</th><th>Patient</th><th>Complaint</th><th>Rx</th></tr></thead>
                  <tbody>
                    {s.recent.map((r) => (
                      <tr key={r.id} onClick={() => navigate("/insert/records")}>
                        <td>{r.date}</td><td>{r.name}<small>{r.num}</small></td><td>{r.cc}</td>
                        <td><span className="dPill">{r.rx}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : <p className="dHint">Kono record nai.</p>}
            </div>

          </div>
          <p className="dFoot">Software Developed by NDSQL — www.ndsql.top</p>
        </>
      )}
    </div>
  );
}