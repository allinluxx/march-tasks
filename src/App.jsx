import { useState } from "react";

const days = [
  {
    date: "Tuesday 18th",
    theme: "LAUNCH DAY",
    color: "#f59e0b",
    status: "TODAY",
    critical: true,
    tasks: [
      { label: "Check eBay £173 has landed in account", category: "MONEY", done: false },
      { label: "Buy product unit 1 with £498 — clock starts today", category: "BUSINESS", done: false },
      { label: "Post Breathly content x2 — TikTok, Reels, Shorts", category: "DROPSHIP", done: false },
      { label: "Email Vimple — confirm 15th DD and request hold on 27th", category: "ADMIN", done: false },
      { label: "Chase AW#1 buyer — confirm exact payment day", category: "FLIPS", done: false },
      { label: "Confirm invoice £498 still on track for Friday", category: "MONEY", done: false },
    ],
    note: "Most important day of the week. Product unit 1 clock starts today — every day counts toward the 14 day cycle.",
  },
  {
    date: "Wednesday 19th",
    theme: "CONTENT & CHASE",
    color: "#f59e0b",
    status: "TOMORROW",
    critical: false,
    tasks: [
      { label: "Post Breathly content x2", category: "DROPSHIP", done: false },
      { label: "Chase AW#1 buyer — payment must land today or tomorrow", category: "FLIPS", done: false },
      { label: "Film next batch of Breathly content — keep bank full", category: "DROPSHIP", done: false },
      { label: "Check Vimple has responded to email", category: "ADMIN", done: false },
      { label: "Monitor product unit 1 — confirm order processing", category: "BUSINESS", done: false },
    ],
    note: "Content day. Keep posting daily without fail — consistency is everything in week one of Breathly.",
  },
  {
    date: "Thursday 20th",
    theme: "AW#1 MONEY + CIEF DEADLINE",
    color: "#f87171",
    status: "CRITICAL",
    critical: true,
    tasks: [
      { label: "AW#1 partial £1,399 must land today — chase if not received", category: "FLIPS", done: false },
      { label: "Pay CIEF £762.72 immediately when AW#1 lands", category: "MONEY", done: false },
      { label: "Invoice £498 lands today — buy product unit 2 immediately", category: "BUSINESS", done: false },
      { label: "Buy product unit 2 — second clock starts", category: "BUSINESS", done: false },
      { label: "Post Breathly content x2", category: "DROPSHIP", done: false },
      { label: "Confirm Vimple happy with CIEF payment", category: "ADMIN", done: false },
    ],
    note: "CIEF manual deadline is today — must be paid by end of day. AW#1 and invoice both land today giving you the funds. Both product units should be running by end of today.",
  },
  {
    date: "Friday 21st",
    theme: "PRODUCT UNITS RUNNING",
    color: "#34d399",
    status: "UPCOMING",
    critical: false,
    tasks: [
      { label: "Confirm both product units ordered and processing", category: "BUSINESS", done: false },
      { label: "Post Breathly content x2", category: "DROPSHIP", done: false },
      { label: "Check AW#3 status — selling well?", category: "FLIPS", done: false },
      { label: "Review Breathly — any views or early traction?", category: "DROPSHIP", done: false },
      { label: "Padel session — Sunday social booked?", category: "PERSONAL", done: false },
    ],
    note: "Both product units in cycle, CIEF paid, AW#3 approaching sale. Breathing room this weekend.",
  },
  {
    date: "Saturday 22nd",
    theme: "CONTENT BATCH DAY",
    color: "#3b82f6",
    status: "UPCOMING",
    critical: false,
    tasks: [
      { label: "Film 5-10 Breathly videos in one session — batch content", category: "DROPSHIP", done: false },
      { label: "Post Breathly content x2", category: "DROPSHIP", done: false },
      { label: "Check AW#3 — any offers or watchers?", category: "FLIPS", done: false },
      { label: "Review what Breathly content is performing best", category: "DROPSHIP", done: false },
    ],
    note: "Use the weekend to batch content so next week is covered. Film in one session, post daily from the bank.",
  },
  {
    date: "Sunday 23rd",
    theme: "PADEL + CONTENT",
    color: "#818cf8",
    status: "UPCOMING",
    critical: false,
    tasks: [
      { label: "Padel social — £10, non negotiable", category: "PERSONAL", done: false },
      { label: "Post Breathly content x2", category: "DROPSHIP", done: false },
      { label: "Check AW#3 — should be getting close to selling", category: "FLIPS", done: false },
      { label: "Plan week ahead — what needs to happen Monday-Friday", category: "ADMIN", done: false },
    ],
    note: "Rest, recharge, play padel. Come back Monday sharp and ready for AW#3 to land.",
  },
  {
    date: "Monday 24th",
    theme: "AW#3 IMMINENT",
    color: "#f59e0b",
    status: "UPCOMING",
    critical: false,
    tasks: [
      { label: "Chase AW#3 — should sell this week", category: "FLIPS", done: false },
      { label: "Post Breathly content x2", category: "DROPSHIP", done: false },
      { label: "AW#1 remaining £900 lands — confirm receipt", category: "MONEY", done: false },
      { label: "Check product units — tracking updates", category: "BUSINESS", done: false },
      { label: "Padel session — weekly mid-week game £9", category: "PERSONAL", done: false },
    ],
    note: "AW#1 remaining £900 lands this week. AW#3 should be selling imminently. Keep content going daily.",
  },
  {
    date: "Tuesday 25th",
    theme: "AW#3 SELLS + REINVEST",
    color: "#f87171",
    status: "UPCOMING",
    critical: true,
    tasks: [
      { label: "AW#3 sells — buy AW#2 and AW#5 same day", category: "FLIPS", done: false },
      { label: "List AW#2 and AW#5 immediately — no delays", category: "FLIPS", done: false },
      { label: "Post Breathly content x2", category: "DROPSHIP", done: false },
      { label: "Check Breathly sales — any conversions yet?", category: "DROPSHIP", done: false },
      { label: "Council Tax £175 due tomorrow — confirm funds available", category: "MONEY", done: false },
    ],
    note: "Same day reinvestment is critical. AW#3 sells — AW#2 and AW#5 bought the same day. No gaps in the cycle.",
  },
  {
    date: "Wednesday 26th",
    theme: "COUNCIL TAX + CONTENT",
    color: "#f59e0b",
    status: "UPCOMING",
    critical: false,
    tasks: [
      { label: "Pay Council Tax £175", category: "MONEY", done: false },
      { label: "Post Breathly content x2", category: "DROPSHIP", done: false },
      { label: "Check AW#2 and AW#5 listed and active", category: "FLIPS", done: false },
      { label: "Confirm £1,505.81 plan for 3rd April — Vimple arrangement", category: "ADMIN", done: false },
    ],
    note: "Council tax goes today. After this the only bills left are car + water on 28th. Nearly through March.",
  },
  {
    date: "Thursday 27th",
    theme: "AW#2 SELLS + PRODUCT LANDS",
    color: "#34d399",
    status: "UPCOMING",
    critical: true,
    tasks: [
      { label: "AW#2 sells — buy AW#4 same day", category: "FLIPS", done: false },
      { label: "Product units 1 and 2 sell — reinvest into units 3 and 4", category: "BUSINESS", done: false },
      { label: "Post Breathly content x2", category: "DROPSHIP", done: false },
      { label: "NO CIEF DD today — confirmed held until April", category: "MONEY", done: false },
      { label: "Check balance — should be healthiest point of month", category: "MONEY", done: false },
    ],
    note: "Big day. AW#2 sells, product units sell, reinvest everything immediately. CIEF DD held — no hit today.",
  },
  {
    date: "Friday 28th",
    theme: "CAR + WATER + CLOSE MARCH",
    color: "#f59e0b",
    status: "UPCOMING",
    critical: false,
    tasks: [
      { label: "Pay Car + Water £434", category: "MONEY", done: false },
      { label: "Post Breathly content x2", category: "DROPSHIP", done: false },
      { label: "Review March — how did we do vs targets?", category: "ADMIN", done: false },
      { label: "Confirm April plan — CIEF on 3rd, consignment on 3rd", category: "ADMIN", done: false },
      { label: "AW#4 + AW#5 both listed and in cycle for April", category: "FLIPS", done: false },
    ],
    note: "Last major bills day of March. Car + water paid, entering April with AW#4 + AW#5 in cycle and product lanes 3 + 4 running.",
  },
  {
    date: "Saturday 29th — 31st",
    theme: "CLOSE STRONG",
    color: "#34d399",
    status: "UPCOMING",
    critical: false,
    tasks: [
      { label: "Post Breathly content x2 daily", category: "DROPSHIP", done: false },
      { label: "Review Breathly performance — which videos hit?", category: "DROPSHIP", done: false },
      { label: "Padel Sunday social £10", category: "PERSONAL", done: false },
      { label: "Prep April — batch content, plan first week", category: "ADMIN", done: false },
      { label: "Check all units in cycle and on track", category: "FLIPS", done: false },
    ],
    note: "March closed. Enter April with £2,598+ balance, 4 income lanes running, Amex on holiday, Paris in the plan.",
  },
];

const categoryColors = {
  MONEY: "#34d399",
  BUSINESS: "#f59e0b",
  DROPSHIP: "#3b82f6",
  FLIPS: "#818cf8",
  ADMIN: "#6b7280",
  PERSONAL: "#f472b6",
};

export default function MarchTasks() {
  const [activeDay, setActiveDay] = useState(0);
  const [checked, setChecked] = useState({});
  const d = days[activeDay];

  const toggle = (dayIdx, taskIdx) => {
    const key = `${dayIdx}-${taskIdx}`;
    setChecked(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const completedCount = d.tasks.filter((_, i) => checked[`${activeDay}-${i}`]).length;

  return (
    <div style={{ fontFamily: "'DM Mono', monospace", background: "#06060a", minHeight: "100vh", color: "#e2e4ef" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .card { background: #0a0a10; border-radius: 10px; padding: 16px; }
        .day-btn { cursor: pointer; border: none; background: none; transition: all 0.2s; font-family: 'DM Mono', monospace; }
        .task-row { display: flex; gap: 12px; align-items: flex-start; padding: 10px 12px; border-radius: 8px; cursor: pointer; transition: all 0.15s; margin-bottom: 6px; }
        .task-row:hover { background: #0f0f18; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .fade { animation: fadeUp 0.25s ease; }
        @keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.4} }
        ::-webkit-scrollbar { height: 4px; } ::-webkit-scrollbar-track { background: #06060a; } ::-webkit-scrollbar-thumb { background: #1a1a2e; border-radius: 2px; }
      `}</style>

      {/* Header */}
      <div style={{ background: "#08080e", borderBottom: "1px solid #12121e", padding: "20px 24px 16px" }}>
        <p style={{ fontFamily: "'Bebas Neue', monospace", fontSize: 10, letterSpacing: "0.3em", color: "#3b82f6", marginBottom: 4 }}>LUXX · LS EQUIPE LTD · DAILY EXECUTION</p>
        <h1 style={{ fontFamily: "'Bebas Neue', monospace", fontSize: 38, color: "#fff", letterSpacing: "0.04em", lineHeight: 1 }}>MARCH TASK BREAKDOWN</h1>
        <p style={{ fontSize: 11, color: "#3d4160", marginTop: 4, marginBottom: 16 }}>18th → 31st March 2026 · Day by day execution plan</p>

        {/* Day Selector — Scrollable */}
        <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 4 }}>
          {days.map((day, i) => (
            <button key={i} className="day-btn" onClick={() => setActiveDay(i)} style={{
              padding: "8px 14px", borderRadius: 8, flexShrink: 0, fontSize: 11,
              background: activeDay === i ? day.color : "#0a0a10",
              color: activeDay === i ? "#000" : day.status === "TODAY" ? day.color : "#3d4160",
              border: `1px solid ${activeDay === i ? day.color : day.critical ? day.color + "44" : "#14141f"}`,
              fontWeight: activeDay === i ? 500 : 400,
            }}>
              <div>{day.date.split(" ").slice(0, 2).join(" ")}</div>
              {day.status === "TODAY" && <div style={{ fontSize: 9, marginTop: 2 }}>TODAY</div>}
              {day.critical && day.status !== "TODAY" && <div style={{ fontSize: 9, marginTop: 2, color: activeDay === i ? "#000" : "#f87171" }}>CRITICAL</div>}
            </button>
          ))}
        </div>
      </div>

      <div className="fade" key={activeDay} style={{ padding: "20px 24px" }}>

        {/* Day Header */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 16, marginBottom: 16, alignItems: "center" }}>
          <div>
            <p style={{ fontFamily: "'Bebas Neue', monospace", fontSize: 11, letterSpacing: "0.3em", color: d.color, marginBottom: 4 }}>{d.date} · {d.status}</p>
            <h2 style={{ fontFamily: "'Bebas Neue', monospace", fontSize: 42, color: "#fff", lineHeight: 1, letterSpacing: "0.02em" }}>{d.theme}</h2>
          </div>
          <div style={{ background: "#0a0a10", border: `1px solid ${d.color}44`, borderRadius: 12, padding: "14px 20px", textAlign: "center" }}>
            <p style={{ fontSize: 10, color: d.color, letterSpacing: "0.1em", marginBottom: 4 }}>COMPLETED</p>
            <p style={{ fontFamily: "'Bebas Neue', monospace", fontSize: 36, color: "#fff", lineHeight: 1 }}>{completedCount}/{d.tasks.length}</p>
          </div>
        </div>

        {/* Tasks */}
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16 }}>
          <div>
            <div className="card" style={{ border: `1px solid ${d.color}33` }}>
              <p style={{ color: d.color, fontSize: 10, letterSpacing: "0.2em", marginBottom: 14 }}>TASKS</p>
              {d.tasks.map((task, i) => {
                const isChecked = checked[`${activeDay}-${i}`];
                return (
                  <div key={i} className="task-row" onClick={() => toggle(activeDay, i)} style={{ background: isChecked ? "#0a1a0a" : "transparent", border: `1px solid ${isChecked ? "#34d39933" : "transparent"}` }}>
                    <div style={{
                      width: 20, height: 20, borderRadius: 5, border: `1.5px solid ${isChecked ? "#34d399" : d.color}`,
                      background: isChecked ? "#34d399" : "transparent", flexShrink: 0, marginTop: 1,
                      display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s"
                    }}>
                      {isChecked && <p style={{ fontSize: 12, color: "#000", lineHeight: 1 }}>✓</p>}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 12, color: isChecked ? "#4a5568" : "#c8cce0", lineHeight: 1.5, textDecoration: isChecked ? "line-through" : "none" }}>{task.label}</p>
                      <span style={{ fontSize: 9, background: `${categoryColors[task.category]}22`, color: categoryColors[task.category], padding: "2px 6px", borderRadius: 3, letterSpacing: "0.1em", marginTop: 4, display: "inline-block" }}>{task.category}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {/* Day note */}
            <div className="card" style={{ border: `1px solid ${d.color}33` }}>
              <p style={{ color: d.color, fontSize: 10, letterSpacing: "0.2em", marginBottom: 10 }}>DAY FOCUS</p>
              <p style={{ fontSize: 12, color: "#a0a4bc", lineHeight: 1.8 }}>{d.note}</p>
            </div>

            {/* Category Legend */}
            <div className="card" style={{ border: "1px solid #14141f" }}>
              <p style={{ color: "#fff", fontSize: 10, letterSpacing: "0.2em", marginBottom: 12 }}>CATEGORIES</p>
              {Object.entries(categoryColors).map(([cat, col]) => (
                <div key={cat} style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 0" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: col, flexShrink: 0 }} />
                  <p style={{ fontSize: 11, color: "#5a5f7a" }}>{cat}</p>
                </div>
              ))}
            </div>

            {/* March end goal */}
            <div className="card" style={{ border: "1px solid #34d39933" }}>
              <p style={{ color: "#34d399", fontSize: 10, letterSpacing: "0.2em", marginBottom: 10 }}>MARCH END GOAL</p>
              {[
                { label: "End balance", value: "£2,598+" },
                { label: "AW units in April cycle", value: "AW#4 + AW#5" },
                { label: "Product lanes", value: "Units 3 + 4 running" },
                { label: "Breathly", value: "First sales proven" },
                { label: "Amex", value: "Holiday secured ✅" },
                { label: "Paris", value: "Target — April hits £7,500" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: i < 5 ? "1px solid #0f0f18" : "none" }}>
                  <p style={{ fontSize: 11, color: "#5a5f7a" }}>{item.label}</p>
                  <p style={{ fontSize: 11, color: "#34d399" }}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
