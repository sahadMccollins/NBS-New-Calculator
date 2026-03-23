// "use client";

// import { useState, useCallback, useEffect } from "react";

// const APPLIANCES = [
//   { id: 1, cat: "cooling", icon: "❄️", name: "Air Conditioner – Split (1.0 TR)", watts: 1200 },
//   { id: 2, cat: "cooling", icon: "❄️", name: "Air Conditioner – Split (1.5 TR)", watts: 1800 },
//   { id: 3, cat: "cooling", icon: "❄️", name: "Air Conditioner – Window (1.0 TR)", watts: 1200 },
//   { id: 4, cat: "cooling", icon: "❄️", name: "Air Conditioner – Window (1.5 TR)", watts: 2000 },
//   { id: 5, cat: "cooling", icon: "🌬️", name: "Air Coolers", watts: 100 },
//   { id: 6, cat: "entertainment", icon: "🔊", name: "Audio System", watts: 100 },
//   { id: 7, cat: "cooling", icon: "🌀", name: "Ceiling Fan, 48 inches sweep", watts: 67 },
//   { id: 8, cat: "cooling", icon: "🌀", name: "Ceiling Fan, 56 inches sweep", watts: 67 },
//   { id: 9, cat: "office", icon: "💻", name: "Computer - Laptop", watts: 67 },
//   { id: 10, cat: "office", icon: "🖥️", name: "Computer - PC", watts: 300 },
//   { id: 11, cat: "kitchen", icon: "☕", name: "Electric Kettle", watts: 2000 },
//   { id: 12, cat: "laundry", icon: "🔥", name: "Electric Iron 1000 Watt", watts: 1000 },
//   { id: 13, cat: "cooling", icon: "🌀", name: "Exhaust Fan, 9 inches sweep", watts: 30 },
//   { id: 14, cat: "laundry", icon: "💨", name: "Hair Dryer", watts: 1000 },
//   { id: 15, cat: "water", icon: "🚿", name: "Geyser 10 ltrs Capacity", watts: 1500 },
//   { id: 16, cat: "water", icon: "⚡", name: "Immersion Heater 1000 Watt", watts: 1000 },
//   { id: 17, cat: "water", icon: "🌡️", name: "Immersion Rod", watts: 650 },
//   { id: 18, cat: "kitchen", icon: "🍳", name: "Induction Cooker", watts: 1000 },
//   { id: 19, cat: "lighting", icon: "💡", name: "Lamp - 100 Watt Incandescent Lamp", watts: 100 },
//   { id: 20, cat: "lighting", icon: "💡", name: "Lamp - 18 Watt CFL", watts: 18 },
//   { id: 21, cat: "lighting", icon: "💡", name: "Lamp - 40 Watt Incandescent Lamp", watts: 40 },
//   { id: 22, cat: "lighting", icon: "🔦", name: "Lamp - 40 Watt Tube Light, 4 Feet (With Electronic Choke)", watts: 36 },
//   { id: 23, cat: "lighting", icon: "💡", name: "Lamp - 60 Watt Incandescent Lamp", watts: 30 },
//   { id: 24, cat: "lighting", icon: "💡", name: "Lamp - 9 Watt CFL", watts: 9 },
//   { id: 25, cat: "lighting", icon: "🔦", name: "Lamp - Single Fluorescent Tube Light (With Conventional Choke)", watts: 30 },
//   { id: 26, cat: "kitchen", icon: "🍳", name: "Microwave Oven", watts: 1200 },
//   { id: 27, cat: "kitchen", icon: "🥣", name: "Mixer/Blender", watts: 500 },
//   { id: 28, cat: "office", icon: "📱", name: "Mobile Charger", watts: 10 },
//   { id: 29, cat: "lighting", icon: "🦟", name: "Mosquito Repellent", watts: 8 },
//   { id: 30, cat: "lighting", icon: "🌙", name: "Night Lamp", watts: 5 },
//   { id: 31, cat: "kitchen", icon: "🍳", name: "OTG Oven", watts: 800 },
//   { id: 32, cat: "cooling", icon: "🌀", name: "Other Fans", watts: 55 },
//   { id: 33, cat: "laundry", icon: "🫧", name: "Other Washing Machines", watts: 500 },
//   { id: 34, cat: "kitchen", icon: "🧊", name: "Refrigerator - 165 ltrs", watts: 100 },
//   { id: 35, cat: "kitchen", icon: "🧊", name: "Refrigerator - 180 ltrs (Frost Free)", watts: 130 },
//   { id: 36, cat: "kitchen", icon: "🧊", name: "Refrigerator - 286 litres", watts: 500 },
//   { id: 37, cat: "entertainment", icon: "📺", name: "Television", watts: 100 },
//   { id: 38, cat: "kitchen", icon: "🍞", name: "Toaster", watts: 1000 },
//   { id: 39, cat: "laundry", icon: "🧹", name: "Vaccum Cleaner", watts: 400 },
//   { id: 40, cat: "laundry", icon: "🫧", name: "Washing Machine - Automatic 5 Kg Capacity", watts: 350 },
//   { id: 41, cat: "laundry", icon: "🫧", name: "Washing Machine - Semi Automatic 5 Kg Capacity", watts: 250 },
//   { id: 42, cat: "water", icon: "🔥", name: "Water Heater - Instant Type", watts: 3000 },
//   { id: 43, cat: "water", icon: "🛢️", name: "Water Heater - Storage Type", watts: 1500 },
//   { id: 44, cat: "water", icon: "💧", name: "Water Pump - 1/2 HP", watts: 370 },
//   { id: 45, cat: "water", icon: "💧", name: "Water Pump - 1 HP", watts: 746 },
// ];

// const TABS = [
//   { key: "all", label: "All Appliances", emoji: "🔌" },
//   { key: "cooling", label: "Cooling", emoji: "❄️" },
//   { key: "lighting", label: "Lighting", emoji: "💡" },
//   { key: "kitchen", label: "Kitchen", emoji: "🍳" },
//   { key: "entertainment", label: "Entertainment", emoji: "📺" },
//   { key: "laundry", label: "Laundry", emoji: "🫧" },
//   { key: "office", label: "Office", emoji: "💻" },
// ];

// function calcUnits(watts, qty, hours) {
//   return (watts * qty * hours * 30) / 1000;
// }


// export default function Home() {
//   const [tariff, setTariff] = useState("0.38");
//   const [activeTab, setActiveTab] = useState("all");
//   const [selections, setSelections] = useState({}); // id -> { qty, hours }
//   const [showResults, setShowResults] = useState(false);

//   const filteredAppliances =
//     activeTab === "all" ? APPLIANCES : APPLIANCES.filter((a) => a.cat === activeTab);

//   const toggleRow = useCallback((id) => {
//     setSelections((prev) => {
//       const next = { ...prev };
//       if (next[id]) {
//         delete next[id];
//       } else {
//         next[id] = { qty: 1, hours: "" };
//       }
//       return next;
//     });
//     setShowResults(false);
//   }, []);

//   const updateQty = useCallback((id, qty) => {
//     setSelections((prev) =>
//       prev[id] ? { ...prev, [id]: { ...prev[id], qty: parseInt(qty) } } : prev
//     );
//     setShowResults(false);
//   }, []);

//   const updateHours = useCallback((id, hours) => {
//     setSelections((prev) =>
//       prev[id] ? { ...prev, [id]: { ...prev[id], hours } } : prev
//     );
//     setShowResults(false);
//   }, []);

//   // Live totals
//   const tariffNum = parseFloat(tariff) || 0.38;
//   let totalUnits = 0;
//   let selectedCount = 0;
//   Object.entries(selections).forEach(([id, s]) => {
//     const app = APPLIANCES.find((a) => a.id === parseInt(id));
//     if (app && parseFloat(s.hours) > 0) {
//       totalUnits += calcUnits(app.watts, s.qty, parseFloat(s.hours));
//     }
//     selectedCount++;
//   });
//   const liveCost = totalUnits * tariffNum;

//   // Build report rows
//   const reportRows = Object.entries(selections)
//     .filter(([, s]) => parseFloat(s.hours) > 0)
//     .map(([id, s]) => {
//       const app = APPLIANCES.find((a) => a.id === parseInt(id));
//       const units = calcUnits(app.watts, s.qty, parseFloat(s.hours));
//       return { ...app, qty: s.qty, hours: s.hours, units };
//     })
//     .sort((a, b) => b.units - a.units);

//   const handleViewReport = () => {
//     if (reportRows.length === 0) {
//       alert("Please select at least one appliance and enter usage hours.");
//       return;
//     }
//     setShowResults(true);
//     setTimeout(() => {
//       document.getElementById("results-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
//     }, 100);
//   };

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
//         :root {
//           --bg: #f4f6fb;
//           --surface: #ffffff;
//           --surface2: #f0f2f8;
//           --border: #e2e6f0;
//           --accent: #7c3aed;
//           --accent-light: #ede9fe;
//           --accent2: #059669;
//           --text: #1e1b4b;
//           --muted: #6b7280;
//         }
//         * { box-sizing: border-box; margin: 0; padding: 0; }
//         body { font-family: 'DM Sans', sans-serif; background: var(--bg); color: var(--text); }
//         .grid-bg::before {
//           content: '';
//           position: fixed; inset: 0;
//           background-image:
//             linear-gradient(rgba(124,58,237,0.03) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(124,58,237,0.03) 1px, transparent 1px);
//           background-size: 60px 60px;
//           pointer-events: none; z-index: 0;
//         }
//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(12px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         .fade-up { animation: fadeUp 0.35s ease both; }
//         select { -webkit-appearance: none; appearance: none; }
//       `}</style>

//       <div className="grid-bg" style={{ minHeight: "100vh", background: "var(--bg)", fontFamily: "'DM Sans', sans-serif" }}>
//         <div style={{ position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", padding: "36px 24px 120px" }}>

//           {/* Header */}
//           <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 40, flexWrap: "wrap", gap: 16 }}>
//             <div>
//               <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 22, color: "var(--accent)" }}>NBS Group</div>
//               <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 3, textTransform: "uppercase", letterSpacing: "0.1em" }}>Energy Solutions</div>
//             </div>
//             <div style={{ textAlign: "right" }}>
//               <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 26, letterSpacing: -0.5, color: "var(--text)" }}>
//                 Appliance <span style={{ color: "var(--accent)" }}>Energy</span> Calculator
//               </h1>
//               <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 4 }}>Select appliances, set usage hours — get your monthly estimate</p>
//             </div>
//           </div>

//           {/* Tariff Row */}
//           {/* <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "16px 24px", marginBottom: 20, display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>
//             <label style={{ fontSize: 13, color: "var(--muted)", whiteSpace: "nowrap" }}>⚡ Electricity Tariff Rate</label>
//             <input
//               type="number"
//               value={tariff}
//               onChange={(e) => setTariff(e.target.value)}
//               step="0.01" min="0.01"
//               placeholder="AED/kWh"
//               style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text)", fontFamily: "'DM Sans', sans-serif", fontSize: 15, padding: "8px 14px", width: 120, outline: "none" }}
//             />
//             <span style={{ fontSize: 12, color: "var(--muted)" }}>AED per kWh — Dubai default: 0.38 AED/kWh</span>
//           </div> */}

//           {/* Category Tabs */}
//           <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
//             {TABS.map((tab) => (
//               <button
//                 key={tab.key}
//                 onClick={() => setActiveTab(tab.key)}
//                 style={{
//                   background: activeTab === tab.key ? "var(--accent)" : "var(--surface)",
//                   border: `1px solid ${activeTab === tab.key ? "var(--accent)" : "var(--border)"}`,
//                   borderRadius: 100,
//                   padding: "8px 18px",
//                   fontSize: 13,
//                   fontWeight: 500,
//                   cursor: "pointer",
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 7,
//                   color: activeTab === tab.key ? "#fff" : "var(--muted)",
//                   boxShadow: activeTab === tab.key ? "0 4px 12px rgba(124,58,237,0.25)" : "0 1px 3px rgba(0,0,0,0.05)",
//                   transition: "all 0.2s",
//                   fontFamily: "'DM Sans', sans-serif",
//                 }}
//               >
//                 {/* {tab.emoji} {tab.label} */}
//                 {tab.label}
//               </button>
//             ))}
//           </div>

//           {/* Table Card */}
//           <div className="fade-up" style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden", marginBottom: 24, boxShadow: "0 2px 16px rgba(124,58,237,0.07)" }}>
//             {/* Table Header */}
//             <div style={{ display: "grid", gridTemplateColumns: "40px 1fr 130px 160px 160px", background: "linear-gradient(135deg,#6d28d9,#4c1d95)", padding: "14px 20px", gap: 12, alignItems: "center" }}>
//               {["", "Appliance", "No. of Units", "Hours / Day", "Units / Month (kWh)"].map((h, i) => (
//                 <div key={i} style={{ fontFamily: "Syne, sans-serif", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", color: "rgba(255,255,255,0.75)", textAlign: i === 1 ? "left" : "center" }}>{h}</div>
//               ))}
//             </div>

//             {/* Rows */}
//             {filteredAppliances.map((app) => {
//               const sel = selections[app.id];
//               const isChecked = !!sel;
//               const qty = sel?.qty || 1;
//               const hrs = sel?.hours ?? "";
//               const hrsNum = parseFloat(hrs) || 0;
//               const units = isChecked && hrsNum > 0 ? calcUnits(app.watts, qty, hrsNum) : null;

//               return (
//                 <div
//                   key={app.id}
//                   style={{
//                     display: "grid",
//                     gridTemplateColumns: "40px 1fr 130px 160px 160px",
//                     padding: "0 20px",
//                     gap: 12,
//                     alignItems: "center",
//                     borderBottom: "1px solid var(--border)",
//                     minHeight: 58,
//                     background: isChecked ? "#faf8ff" : "#fff",
//                     borderLeft: isChecked ? "3px solid var(--accent)" : "3px solid transparent",
//                     transition: "background 0.2s",
//                   }}
//                 >
//                   {/* Checkbox */}
//                   <div
//                     onClick={() => toggleRow(app.id)}
//                     style={{
//                       width: 20, height: 20, borderRadius: 5,
//                       border: `2px solid ${isChecked ? "var(--accent)" : "var(--border)"}`,
//                       cursor: "pointer",
//                       display: "flex", alignItems: "center", justifyContent: "center",
//                       background: isChecked ? "var(--accent)" : "#fff",
//                       flexShrink: 0, transition: "all 0.2s",
//                       fontSize: 11, fontWeight: 700, color: "#fff",
//                       userSelect: "none",
//                     }}
//                   >
//                     {isChecked ? "✓" : ""}
//                   </div>

//                   {/* Name */}
//                   <div style={{ fontSize: 14, color: isChecked ? "var(--text)" : "var(--muted)", fontWeight: isChecked ? 500 : 400, display: "flex", alignItems: "center", gap: 10, transition: "color 0.2s" }}>
//                     {/* <span style={{ fontSize: 18, opacity: isChecked ? 1 : 0.5 }}>{app.icon}</span> */}
//                     {app.name}
//                     {/* <span style={{ fontSize: 11, color: "var(--muted)", marginLeft: 4 }}>({app.watts}W)</span> */}
//                   </div>

//                   {/* Qty */}
//                   <select
//                     value={qty}
//                     onChange={(e) => updateQty(app.id, e.target.value)}
//                     disabled={!isChecked}
//                     style={{
//                       background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 8,
//                       color: "var(--text)", fontFamily: "'DM Sans', sans-serif", fontSize: 14,
//                       padding: "8px 10px", width: "100%", outline: "none",
//                       opacity: isChecked ? 1 : 0.4, cursor: isChecked ? "pointer" : "not-allowed",
//                     }}
//                   >
//                     {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25].map((n) => (
//                       <option key={n} value={n}>{n}</option>
//                     ))}
//                   </select>

//                   {/* Hours */}
//                   <input
//                     type="number"
//                     value={hrs}
//                     onChange={(e) => updateHours(app.id, e.target.value)}
//                     disabled={!isChecked}
//                     min="0" max="24" step="0.5"
//                     placeholder="e.g. 8"
//                     style={{
//                       background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 8,
//                       color: "var(--text)", fontFamily: "'DM Sans', sans-serif", fontSize: 14,
//                       padding: "8px 12px", width: "100%", outline: "none",
//                       opacity: isChecked ? 1 : 0.4, cursor: isChecked ? "text" : "not-allowed",
//                     }}
//                   />

//                   {/* Units */}
//                   {/* <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15, color: units !== null ? "var(--accent2)" : "#ccc", textAlign: "center", transition: "color 0.3s" }}>
//                     {units !== null ? units.toFixed(1) : "—"}
//                   </div> */}
//                   <div
//                     style={{
//                       // fontFamily: "Syne, sans-serif",
//                       fontWeight: 700,
//                       fontSize: 15,
//                       color: units !== null ? "var(--accent2)" : "#ccc",
//                       textAlign: "center",
//                       transition: "color 0.3s",
//                     }}
//                   >
//                     {units !== null ? Math.round(units) : "—"}
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           {/* Sticky Summary Bar */}
//           <div style={{
//             background: "rgba(255,255,255,0.95)", border: "1px solid var(--border)", borderRadius: 16,
//             padding: "24px 32px", display: "flex", alignItems: "center", justifyContent: "space-between",
//             gap: 20, flexWrap: "wrap", position: "sticky", bottom: 20,
//             backdropFilter: "blur(12px)", zIndex: 10,
//             boxShadow: "0 8px 32px rgba(124,58,237,0.12)",
//           }}>
//             <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
//               <Stat label="Monthly Consumption" value={totalUnits.toFixed(1)} sub="kWh / month" color="var(--accent)" />
//               {/* <Stat label="Monthly Cost" value={`AED ${liveCost.toFixed(2)}`} sub="estimated bill" color="var(--accent2)" /> */}
//               <Stat label="Selected Appliances" value={selectedCount} sub="items active" color="var(--text)" />
//             </div>
//             <button
//               onClick={handleViewReport}
//               style={{
//                 background: "var(--accent)", color: "#fff", fontFamily: "Syne, sans-serif", fontWeight: 700,
//                 fontSize: 15, padding: "15px 36px", borderRadius: 100, border: "none", cursor: "pointer",
//                 display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap",
//                 boxShadow: "0 4px 16px rgba(124,58,237,0.3)", transition: "all 0.2s",
//               }}
//             >
//               ⚡ View Full Report
//             </button>
//           </div>

//           {/* Results Panel */}
//           {showResults && reportRows.length > 0 && (
//             <div id="results-panel" className="fade-up" style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 16, padding: 32, marginTop: 24, boxShadow: "0 4px 24px rgba(124,58,237,0.08)" }}>
//               <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 18, marginBottom: 24, display: "flex", alignItems: "center", gap: 10, color: "var(--text)" }}>
//                 📊 Full Energy Report
//               </h3>

//               {/* Result boxes */}
//               <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
//                 <ResultBox label="Monthly Consumption" value={`${totalUnits.toFixed(1)}`} sub="kWh / month" />
//                 <ResultBox label="Monthly Bill" value={`AED ${liveCost.toFixed(2)}`} sub={`@ AED ${tariffNum}/kWh`} green />
//                 <ResultBox label="Annual Bill" value={`AED ${(liveCost * 12).toFixed(0)}`} sub="projected per year" small />
//                 <ResultBox label="Daily Consumption" value={`${(totalUnits / 30).toFixed(1)}`} sub="kWh / day" small />
//               </div>

//               {/* Breakdown table */}
//               <div style={{ overflowX: "auto" }}>
//                 <table style={{ width: "100%", borderCollapse: "collapse" }}>
//                   <thead>
//                     <tr>
//                       {["Appliance", "Wattage", "Qty", "Hrs/Day", "kWh/Month", "Cost/Month (AED)", "% of Bill"].map((h) => (
//                         <th key={h} style={{ background: "var(--surface2)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.07em", color: "var(--muted)", padding: "10px 16px", textAlign: "left", borderBottom: "1px solid var(--border)" }}>{h}</th>
//                       ))}
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {reportRows.map((r) => (
//                       <tr key={r.id}>
//                         <td style={{ padding: "11px 16px", fontSize: 13, borderBottom: "1px solid var(--border)" }}>{r.icon} {r.name}</td>
//                         <td style={{ padding: "11px 16px", fontSize: 13, borderBottom: "1px solid var(--border)", textAlign: "center" }}>{r.watts}W</td>
//                         <td style={{ padding: "11px 16px", fontSize: 13, borderBottom: "1px solid var(--border)", textAlign: "center" }}>{r.qty}</td>
//                         <td style={{ padding: "11px 16px", fontSize: 13, borderBottom: "1px solid var(--border)", textAlign: "center" }}>{r.hours}</td>
//                         <td style={{ padding: "11px 16px", fontSize: 13, borderBottom: "1px solid var(--border)", textAlign: "center", fontWeight: 700, color: "var(--accent2)" }}>{r.units.toFixed(1)}</td>
//                         <td style={{ padding: "11px 16px", fontSize: 13, borderBottom: "1px solid var(--border)", textAlign: "center" }}>{(r.units * tariffNum).toFixed(2)}</td>
//                         <td style={{ padding: "11px 16px", fontSize: 13, borderBottom: "1px solid var(--border)", textAlign: "center" }}>{((r.units / totalUnits) * 100).toFixed(1)}%</td>
//                       </tr>
//                     ))}
//                     <tr style={{ fontWeight: 700, background: "#faf8ff" }}>
//                       <td colSpan={4} style={{ padding: "11px 16px", color: "var(--text)" }}>TOTAL</td>
//                       <td style={{ padding: "11px 16px", textAlign: "center", color: "var(--accent2)", fontWeight: 800 }}>{totalUnits.toFixed(1)}</td>
//                       <td style={{ padding: "11px 16px", textAlign: "center", color: "var(--accent)", fontWeight: 800 }}>AED {liveCost.toFixed(2)}</td>
//                       <td style={{ padding: "11px 16px", textAlign: "center" }}>100%</td>
//                     </tr>
//                   </tbody>
//                 </table>
//               </div>

//               {/* Disclaimer */}
//               <div style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.7, borderTop: "1px solid var(--border)", paddingTop: 18, marginTop: 18 }}>
//                 <strong style={{ color: "var(--text)" }}>⚡ Top Consumer:</strong>{" "}
//                 {reportRows[0].icon} {reportRows[0].name} accounts for {((reportRows[0].units / totalUnits) * 100).toFixed(1)}% of your consumption ({reportRows[0].units.toFixed(1)} kWh/month).<br /><br />
//                 This estimate is based on average appliance wattage and your entered usage hours. Actual consumption may vary based on appliance efficiency rating, age, and local tariff structure. Tariff rate used: AED {tariffNum}/kWh. Contact NBS Group for a detailed energy audit and savings assessment.
//               </div>
//             </div>
//           )}

//         </div>
//       </div>
//     </>
//   );
// }

// function Stat({ label, value, sub, color }) {
//   return (
//     <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
//       <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--muted)" }}>{label}</div>
//       <div
//         style={{
//           // fontFamily: "Syne, sans-serif",
//           fontWeight: 800, fontSize: 26, color, lineHeight: 1
//         }}
//       >{value}</div>
//       <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{sub}</div>
//     </div>
//   );
// }

// function ResultBox({ label, value, sub, green, small }) {
//   return (
//     <div style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 12, padding: 20 }}>
//       <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--muted)", marginBottom: 8 }}>{label}</div>
//       <div
//         style={{
//           // fontFamily: "Syne, sans-serif",
//           fontWeight: 800, fontSize: small ? 20 : 24, color: green ? "var(--accent2)" : "var(--accent)", lineHeight: 1
//         }}>{value}</div>
//       <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 6 }}>{sub}</div>
//     </div>
//   );
// }



"use client";

import { useState, useCallback } from "react";

const APPLIANCES = [
  { id: 1, cat: "cooling", icon: "❄️", name: "Air Conditioner – Split (1.0 TR)", watts: 1200 },
  { id: 2, cat: "cooling", icon: "❄️", name: "Air Conditioner – Split (1.5 TR)", watts: 1800 },
  { id: 3, cat: "cooling", icon: "❄️", name: "Air Conditioner – Window (1.0 TR)", watts: 1200 },
  { id: 4, cat: "cooling", icon: "❄️", name: "Air Conditioner – Window (1.5 TR)", watts: 2000 },
  { id: 5, cat: "cooling", icon: "🌬️", name: "Air Coolers", watts: 100 },
  { id: 6, cat: "entertainment", icon: "🔊", name: "Audio System", watts: 100 },
  { id: 7, cat: "cooling", icon: "🌀", name: "Ceiling Fan, 48 inches sweep", watts: 67 },
  { id: 8, cat: "cooling", icon: "🌀", name: "Ceiling Fan, 56 inches sweep", watts: 67 },
  { id: 9, cat: "office", icon: "💻", name: "Computer - Laptop", watts: 67 },
  { id: 10, cat: "office", icon: "🖥️", name: "Computer - PC", watts: 300 },
  { id: 11, cat: "kitchen", icon: "☕", name: "Electric Kettle", watts: 2000 },
  { id: 12, cat: "laundry", icon: "🔥", name: "Electric Iron 1000 Watt", watts: 1000 },
  { id: 13, cat: "cooling", icon: "🌀", name: "Exhaust Fan, 9 inches sweep", watts: 30 },
  { id: 14, cat: "laundry", icon: "💨", name: "Hair Dryer", watts: 1000 },
  { id: 15, cat: "water", icon: "🚿", name: "Geyser 10 ltrs Capacity", watts: 1500 },
  { id: 16, cat: "water", icon: "⚡", name: "Immersion Heater 1000 Watt", watts: 1000 },
  { id: 17, cat: "water", icon: "🌡️", name: "Immersion Rod", watts: 650 },
  { id: 18, cat: "kitchen", icon: "🍳", name: "Induction Cooker", watts: 1000 },
  { id: 19, cat: "lighting", icon: "💡", name: "Lamp - 100 Watt Incandescent Lamp", watts: 100 },
  { id: 20, cat: "lighting", icon: "💡", name: "Lamp - 18 Watt CFL", watts: 18 },
  { id: 21, cat: "lighting", icon: "💡", name: "Lamp - 40 Watt Incandescent Lamp", watts: 40 },
  { id: 22, cat: "lighting", icon: "🔦", name: "Lamp - 40 Watt Tube Light, 4 Feet (With Electronic Choke)", watts: 36 },
  { id: 23, cat: "lighting", icon: "💡", name: "Lamp - 60 Watt Incandescent Lamp", watts: 30 },
  { id: 24, cat: "lighting", icon: "💡", name: "Lamp - 9 Watt CFL", watts: 9 },
  { id: 25, cat: "lighting", icon: "🔦", name: "Lamp - Single Fluorescent Tube Light (With Conventional Choke)", watts: 30 },
  { id: 26, cat: "kitchen", icon: "🍳", name: "Microwave Oven", watts: 1200 },
  { id: 27, cat: "kitchen", icon: "🥣", name: "Mixer/Blender", watts: 500 },
  { id: 28, cat: "office", icon: "📱", name: "Mobile Charger", watts: 10 },
  { id: 29, cat: "lighting", icon: "🦟", name: "Mosquito Repellent", watts: 8 },
  { id: 30, cat: "lighting", icon: "🌙", name: "Night Lamp", watts: 5 },
  { id: 31, cat: "kitchen", icon: "🍳", name: "OTG Oven", watts: 800 },
  { id: 32, cat: "cooling", icon: "🌀", name: "Other Fans", watts: 55 },
  { id: 33, cat: "laundry", icon: "🫧", name: "Other Washing Machines", watts: 500 },
  { id: 34, cat: "kitchen", icon: "🧊", name: "Refrigerator - 165 ltrs", watts: 100 },
  { id: 35, cat: "kitchen", icon: "🧊", name: "Refrigerator - 180 ltrs (Frost Free)", watts: 130 },
  { id: 36, cat: "kitchen", icon: "🧊", name: "Refrigerator - 286 litres", watts: 500 },
  { id: 37, cat: "entertainment", icon: "📺", name: "Television", watts: 100 },
  { id: 38, cat: "kitchen", icon: "🍞", name: "Toaster", watts: 1000 },
  { id: 39, cat: "laundry", icon: "🧹", name: "Vaccum Cleaner", watts: 400 },
  { id: 40, cat: "laundry", icon: "🫧", name: "Washing Machine - Automatic 5 Kg Capacity", watts: 350 },
  { id: 41, cat: "laundry", icon: "🫧", name: "Washing Machine - Semi Automatic 5 Kg Capacity", watts: 250 },
  { id: 42, cat: "water", icon: "🔥", name: "Water Heater - Instant Type", watts: 3000 },
  { id: 43, cat: "water", icon: "🛢️", name: "Water Heater - Storage Type", watts: 1500 },
  { id: 44, cat: "water", icon: "💧", name: "Water Pump - 1/2 HP", watts: 370 },
  { id: 45, cat: "water", icon: "💧", name: "Water Pump - 1 HP", watts: 746 },
];

const TABS = [
  { key: "all", label: "All", emoji: "🔌" },
  { key: "cooling", label: "Cooling", emoji: "❄️" },
  { key: "lighting", label: "Lighting", emoji: "💡" },
  { key: "kitchen", label: "Kitchen", emoji: "🍳" },
  { key: "entertainment", label: "Entertain", emoji: "📺" },
  { key: "laundry", label: "Laundry", emoji: "🫧" },
  { key: "office", label: "Office", emoji: "💻" },
];

function calcUnits(watts, qty, hours) {
  return (watts * qty * hours * 30) / 1000;
}

export default function Home() {
  const [tariff] = useState("0.38");
  const [activeTab, setActiveTab] = useState("all");
  const [selections, setSelections] = useState({});
  const [showResults, setShowResults] = useState(false);

  const filteredAppliances =
    activeTab === "all" ? APPLIANCES : APPLIANCES.filter((a) => a.cat === activeTab);

  const toggleRow = useCallback((id) => {
    setSelections((prev) => {
      const next = { ...prev };
      if (next[id]) delete next[id];
      else next[id] = { qty: 1, hours: "" };
      return next;
    });
    setShowResults(false);
  }, []);

  const updateQty = useCallback((id, qty) => {
    setSelections((prev) =>
      prev[id] ? { ...prev, [id]: { ...prev[id], qty: parseInt(qty) } } : prev
    );
    setShowResults(false);
  }, []);

  const updateHours = useCallback((id, hours) => {
    setSelections((prev) =>
      prev[id] ? { ...prev, [id]: { ...prev[id], hours } } : prev
    );
    setShowResults(false);
  }, []);

  const tariffNum = parseFloat(tariff) || 0.38;
  let totalUnits = 0;
  let selectedCount = 0;
  Object.entries(selections).forEach(([id, s]) => {
    const app = APPLIANCES.find((a) => a.id === parseInt(id));
    if (app && parseFloat(s.hours) > 0) totalUnits += calcUnits(app.watts, s.qty, parseFloat(s.hours));
    selectedCount++;
  });
  const liveCost = totalUnits * tariffNum;

  const reportRows = Object.entries(selections)
    .filter(([, s]) => parseFloat(s.hours) > 0)
    .map(([id, s]) => {
      const app = APPLIANCES.find((a) => a.id === parseInt(id));
      const units = calcUnits(app.watts, s.qty, parseFloat(s.hours));
      return { ...app, qty: s.qty, hours: s.hours, units };
    })
    .sort((a, b) => b.units - a.units);

  const handleViewReport = () => {
    if (reportRows.length === 0) {
      alert("Please select at least one appliance and enter usage hours.");
      return;
    }
    setShowResults(true);
    setTimeout(() => {
      document.getElementById("results-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        :root {
          --bg: #f4f6fb;
          --surface: #ffffff;
          --surface2: #f0f2f8;
          --border: #e2e6f0;
          --accent: #7c3aed;
          --accent-light: #ede9fe;
          --accent2: #059669;
          --text: #1e1b4b;
          --muted: #6b7280;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'DM Sans', sans-serif; background: var(--bg); color: var(--text); }
        
        .grid-bg::before {
          content: '';
          position: fixed; inset: 0;
          background-image:
            linear-gradient(rgba(124,58,237,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124,58,237,0.03) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none; z-index: 0;
        }
        
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.35s ease both; }
        select { -webkit-appearance: none; appearance: none; }

        /* ── Desktop table (hidden on mobile) ── */
        .desktop-table { display: block; }
        .mobile-cards  { display: none; }

        /* ── Report table scroll ── */
        .report-table-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; }

        /* ── Result boxes grid ── */
        .result-boxes {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 28px;
        }

        /* ── Summary bar layout ── */
        .summary-bar {
          background: rgba(255,255,255,0.95);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 20px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          position: sticky;
          bottom: 16px;
          backdrop-filter: blur(12px);
          z-index: 10;
          box-shadow: 0 8px 32px rgba(124,58,237,0.12);
        }
        .summary-stats { display: flex; gap: 32px; flex-wrap: wrap; }

        /* ── Tabs scroll ── */
        .tabs-row {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 20px;
        }

        /* ────────────────────────────────────────
           MOBILE  ≤ 640 px
        ──────────────────────────────────────── */
        @media (max-width: 640px) {
          .desktop-table { display: none !important; }
          .mobile-cards  { display: block !important; }

          .tabs-row {
            flex-wrap: nowrap;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 4px;
            scrollbar-width: none;
            margin-bottom: 16px;
          }
          .tabs-row::-webkit-scrollbar { display: none; }
          .tab-btn { flex-shrink: 0; }

          .result-boxes {
            grid-template-columns: repeat(2, 1fr);
            gap: 10px;
          }

          .summary-bar {
            flex-direction: column;
            align-items: stretch;
            padding: 16px 18px;
            border-radius: 14px;
            bottom: 10px;
            gap: 14px;
          }
          .summary-stats {
            gap: 0;
            display: grid;
            grid-template-columns: 1fr 1fr;
          }
          .summary-stats > div {
            padding: 8px 0;
          }
          .summary-stats > div:first-child {
            border-right: 1px solid var(--border);
            padding-right: 12px;
          }
          .report-btn {
            width: 100%;
            justify-content: center;
          }
          .header-row {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 4px !important;
          }
          .header-row h1 { font-size: 20px !important; }
          .page-wrap { padding: 20px 14px 120px !important; }

          .report-table-wrap table {
            min-width: 560px;
          }
          .report-results-grid {
            grid-template-columns: 1fr !important;
          }
        }

        /* ── Tablet 641–900 ── */
        @media (min-width: 641px) and (max-width: 900px) {
          .result-boxes { grid-template-columns: repeat(2, 1fr); }
          .summary-stats { gap: 20px; }
          .page-wrap { padding: 28px 20px 120px !important; }
          .desktop-table-header,
          .desktop-table-row {
            grid-template-columns: 36px 1fr 110px 130px 120px !important;
          }
          .report-table-wrap table { min-width: 580px; }
        }

        /* ── Mobile appliance card ── */
        .appliance-card {
          background: #fff;
          border: 1px solid var(--border);
          border-left: 3px solid transparent;
          border-radius: 10px;
          margin-bottom: 8px;
          padding: 12px 14px;
          transition: background 0.2s, border-color 0.2s;
        }
        .appliance-card.selected {
          background: #faf8ff;
          border-left-color: var(--accent);
        }
        .card-top {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
        }
        .card-checkbox {
          width: 20px; height: 20px;
          border-radius: 5px;
          border: 2px solid var(--border);
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; font-weight: 700; color: #fff;
          flex-shrink: 0;
          transition: all 0.2s;
          background: #fff;
          user-select: none;
        }
        .card-checkbox.on {
          border-color: var(--accent);
          background: var(--accent);
        }
        .card-name {
          font-size: 14px;
          font-weight: 500;
          color: var(--text);
          flex: 1;
          line-height: 1.3;
        }
        .card-units-badge {
          font-size: 13px;
          font-weight: 700;
          color: var(--accent2);
          white-space: nowrap;
        }
        .card-controls {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
          margin-top: 10px;
        }
        .card-control-label {
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.07em;
          color: var(--muted);
          margin-bottom: 4px;
        }
        .card-input {
          background: var(--surface2);
          border: 1px solid var(--border);
          border-radius: 8px;
          color: var(--text);
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          padding: 8px 10px;
          width: 100%;
          outline: none;
        }
        .card-input:disabled { opacity: 0.4; }
      `}</style>

      <div className="grid-bg" style={{ minHeight: "100vh", background: "var(--bg)" }}>
        <div className="page-wrap" style={{ position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", padding: "36px 24px 130px" }}>

          {/* Header */}
          <div className="header-row" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 32, flexWrap: "wrap", gap: 12 }}>
            <div>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 22, color: "var(--accent)" }}>NBS Group</div>
              <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 3, textTransform: "uppercase", letterSpacing: "0.1em" }}>Energy Solutions</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 26, letterSpacing: -0.5, color: "var(--text)" }}>
                Appliance <span style={{ color: "var(--accent)" }}>Energy</span> Calculator
              </h1>
              <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 4 }}>Select appliances, set usage hours — get your monthly estimate</p>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="tabs-row">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                className="tab-btn"
                onClick={() => setActiveTab(tab.key)}
                style={{
                  background: activeTab === tab.key ? "var(--accent)" : "var(--surface)",
                  border: `1px solid ${activeTab === tab.key ? "var(--accent)" : "var(--border)"}`,
                  borderRadius: 100,
                  padding: "8px 16px",
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  color: activeTab === tab.key ? "#fff" : "var(--muted)",
                  boxShadow: activeTab === tab.key ? "0 4px 12px rgba(124,58,237,0.25)" : "0 1px 3px rgba(0,0,0,0.05)",
                  transition: "all 0.2s",
                  fontFamily: "'DM Sans', sans-serif",
                  whiteSpace: "nowrap",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* ── DESKTOP TABLE ── */}
          <div className="desktop-table fade-up" style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden", marginBottom: 24, boxShadow: "0 2px 16px rgba(124,58,237,0.07)" }}>
            {/* Table Header */}
            <div className="desktop-table-header" style={{ display: "grid", gridTemplateColumns: "40px 1fr 130px 160px 160px", background: "linear-gradient(135deg,#6d28d9,#4c1d95)", padding: "14px 20px", gap: 12, alignItems: "center" }}>
              {["", "Appliance", "No. of Units", "Hours / Day", "Units / Month (kWh)"].map((h, i) => (
                <div key={i} style={{ fontFamily: "Syne, sans-serif", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", color: "rgba(255,255,255,0.75)", textAlign: i === 1 ? "left" : "center" }}>{h}</div>
              ))}
            </div>

            {filteredAppliances.map((app) => {
              const sel = selections[app.id];
              const isChecked = !!sel;
              const qty = sel?.qty || 1;
              const hrs = sel?.hours ?? "";
              const hrsNum = parseFloat(hrs) || 0;
              const units = isChecked && hrsNum > 0 ? calcUnits(app.watts, qty, hrsNum) : null;

              return (
                <div
                  key={app.id}
                  className="desktop-table-row"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "40px 1fr 130px 160px 160px",
                    padding: "0 20px",
                    gap: 12,
                    alignItems: "center",
                    borderBottom: "1px solid var(--border)",
                    minHeight: 58,
                    background: isChecked ? "#faf8ff" : "#fff",
                    borderLeft: isChecked ? "3px solid var(--accent)" : "3px solid transparent",
                    transition: "background 0.2s",
                  }}
                >
                  <div
                    onClick={() => toggleRow(app.id)}
                    style={{
                      width: 20, height: 20, borderRadius: 5,
                      border: `2px solid ${isChecked ? "var(--accent)" : "var(--border)"}`,
                      cursor: "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: isChecked ? "var(--accent)" : "#fff",
                      flexShrink: 0, transition: "all 0.2s",
                      fontSize: 11, fontWeight: 700, color: "#fff",
                      userSelect: "none",
                    }}
                  >
                    {isChecked ? "✓" : ""}
                  </div>

                  <div style={{ fontSize: 14, color: isChecked ? "var(--text)" : "var(--muted)", fontWeight: isChecked ? 500 : 400, display: "flex", alignItems: "center", gap: 10, transition: "color 0.2s" }}>
                    {app.name}
                  </div>

                  <select
                    value={qty}
                    onChange={(e) => updateQty(app.id, e.target.value)}
                    disabled={!isChecked}
                    style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text)", fontFamily: "'DM Sans', sans-serif", fontSize: 14, padding: "8px 10px", width: "100%", outline: "none", opacity: isChecked ? 1 : 0.4, cursor: isChecked ? "pointer" : "not-allowed" }}
                  >
                    {Array.from({ length: 25 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>

                  <input
                    type="number"
                    value={hrs}
                    onChange={(e) => updateHours(app.id, e.target.value)}
                    disabled={!isChecked}
                    min="0" max="24" step="0.5"
                    placeholder="e.g. 8"
                    style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text)", fontFamily: "'DM Sans', sans-serif", fontSize: 14, padding: "8px 12px", width: "100%", outline: "none", opacity: isChecked ? 1 : 0.4, cursor: isChecked ? "text" : "not-allowed" }}
                  />

                  <div style={{ fontWeight: 700, fontSize: 15, color: units !== null ? "var(--accent2)" : "#ccc", textAlign: "center", transition: "color 0.3s" }}>
                    {units !== null ? Math.round(units) : "—"}
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── MOBILE CARDS ── */}
          <div className="mobile-cards fade-up" style={{ marginBottom: 20 }}>
            {filteredAppliances.map((app) => {
              const sel = selections[app.id];
              const isChecked = !!sel;
              const qty = sel?.qty || 1;
              const hrs = sel?.hours ?? "";
              const hrsNum = parseFloat(hrs) || 0;
              const units = isChecked && hrsNum > 0 ? calcUnits(app.watts, qty, hrsNum) : null;

              return (
                <div key={app.id} className={`appliance-card${isChecked ? " selected" : ""}`}>
                  <div className="card-top" onClick={() => toggleRow(app.id)}>
                    <div className={`card-checkbox${isChecked ? " on" : ""}`}>
                      {isChecked ? "✓" : ""}
                    </div>
                    <div className="card-name">{app.name}</div>
                    {units !== null && (
                      <div className="card-units-badge">{Math.round(units)} kWh</div>
                    )}
                  </div>

                  {isChecked && (
                    <div className="card-controls">
                      <div>
                        <div className="card-control-label">No. of Units</div>
                        <select
                          value={qty}
                          onChange={(e) => updateQty(app.id, e.target.value)}
                          className="card-input"
                          style={{ cursor: "pointer" }}
                        >
                          {Array.from({ length: 25 }, (_, i) => i + 1).map((n) => (
                            <option key={n} value={n}>{n}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <div className="card-control-label">Hours / Day</div>
                        <input
                          type="number"
                          value={hrs}
                          onChange={(e) => updateHours(app.id, e.target.value)}
                          min="0" max="24" step="0.5"
                          placeholder="e.g. 8"
                          className="card-input"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* ── Sticky Summary Bar ── */}
          <div className="summary-bar">
            <div className="summary-stats">
              <Stat label="Monthly Consumption" value={totalUnits.toFixed(1)} sub="kWh / month" color="var(--accent)" />
              <Stat label="Selected Appliances" value={selectedCount} sub="items active" color="var(--text)" />
            </div>
            <button
              className="report-btn"
              onClick={handleViewReport}
              style={{
                background: "var(--accent)", color: "#fff", fontFamily: "Syne, sans-serif", fontWeight: 700,
                fontSize: 15, padding: "14px 32px", borderRadius: 100, border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap",
                boxShadow: "0 4px 16px rgba(124,58,237,0.3)", transition: "all 0.2s",
              }}
            >
              ⚡ View Full Report
            </button>
          </div>

          {/* ── Results Panel ── */}
          {showResults && reportRows.length > 0 && (
            <div id="results-panel" className="fade-up" style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 16, padding: "28px 20px", marginTop: 24, boxShadow: "0 4px 24px rgba(124,58,237,0.08)" }}>
              <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 18, marginBottom: 24, display: "flex", alignItems: "center", gap: 10, color: "var(--text)" }}>
                📊 Full Energy Report
              </h3>

              <div className="result-boxes">
                <ResultBox label="Monthly Consumption" value={`${totalUnits.toFixed(1)}`} sub="kWh / month" />
                <ResultBox label="Monthly Bill" value={`AED ${liveCost.toFixed(2)}`} sub={`@ AED ${tariffNum}/kWh`} green />
                <ResultBox label="Annual Bill" value={`AED ${(liveCost * 12).toFixed(0)}`} sub="projected per year" small />
                <ResultBox label="Daily Consumption" value={`${(totalUnits / 30).toFixed(1)}`} sub="kWh / day" small />
              </div>

              <div className="report-table-wrap">
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr>
                      {["Appliance", "Wattage", "Qty", "Hrs/Day", "kWh/Month", "Cost/Month (AED)", "% of Bill"].map((h) => (
                        <th key={h} style={{ background: "var(--surface2)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.07em", color: "var(--muted)", padding: "10px 14px", textAlign: "left", borderBottom: "1px solid var(--border)", whiteSpace: "nowrap" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {reportRows.map((r) => (
                      <tr key={r.id}>
                        <td style={{ padding: "11px 14px", fontSize: 13, borderBottom: "1px solid var(--border)", whiteSpace: "nowrap" }}>{r.icon} {r.name}</td>
                        <td style={{ padding: "11px 14px", fontSize: 13, borderBottom: "1px solid var(--border)", textAlign: "center" }}>{r.watts}W</td>
                        <td style={{ padding: "11px 14px", fontSize: 13, borderBottom: "1px solid var(--border)", textAlign: "center" }}>{r.qty}</td>
                        <td style={{ padding: "11px 14px", fontSize: 13, borderBottom: "1px solid var(--border)", textAlign: "center" }}>{r.hours}</td>
                        <td style={{ padding: "11px 14px", fontSize: 13, borderBottom: "1px solid var(--border)", textAlign: "center", fontWeight: 700, color: "var(--accent2)" }}>{r.units.toFixed(1)}</td>
                        <td style={{ padding: "11px 14px", fontSize: 13, borderBottom: "1px solid var(--border)", textAlign: "center" }}>{(r.units * tariffNum).toFixed(2)}</td>
                        <td style={{ padding: "11px 14px", fontSize: 13, borderBottom: "1px solid var(--border)", textAlign: "center" }}>{((r.units / totalUnits) * 100).toFixed(1)}%</td>
                      </tr>
                    ))}
                    <tr style={{ fontWeight: 700, background: "#faf8ff" }}>
                      <td colSpan={4} style={{ padding: "11px 14px", color: "var(--text)" }}>TOTAL</td>
                      <td style={{ padding: "11px 14px", textAlign: "center", color: "var(--accent2)", fontWeight: 800 }}>{totalUnits.toFixed(1)}</td>
                      <td style={{ padding: "11px 14px", textAlign: "center", color: "var(--accent)", fontWeight: 800 }}>AED {liveCost.toFixed(2)}</td>
                      <td style={{ padding: "11px 14px", textAlign: "center" }}>100%</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.7, borderTop: "1px solid var(--border)", paddingTop: 18, marginTop: 18 }}>
                <strong style={{ color: "var(--text)" }}>⚡ Top Consumer:</strong>{" "}
                {reportRows[0].icon} {reportRows[0].name} accounts for {((reportRows[0].units / totalUnits) * 100).toFixed(1)}% of your consumption ({reportRows[0].units.toFixed(1)} kWh/month).<br /><br />
                This estimate is based on average appliance wattage and your entered usage hours. Actual consumption may vary based on appliance efficiency rating, age, and local tariff structure. Tariff rate used: AED {tariffNum}/kWh. Contact NBS Group for a detailed energy audit and savings assessment.
              </div>
            </div>
          )}

        </div>
      </div>
    </>
  );
}

function Stat({ label, value, sub, color }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--muted)" }}>{label}</div>
      <div style={{ fontWeight: 800, fontSize: 24, color, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{sub}</div>
    </div>
  );
}

function ResultBox({ label, value, sub, green, small }) {
  return (
    <div style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 12, padding: "16px 14px" }}>
      <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--muted)", marginBottom: 8 }}>{label}</div>
      <div style={{ fontWeight: 800, fontSize: small ? 18 : 22, color: green ? "var(--accent2)" : "var(--accent)", lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 6 }}>{sub}</div>
    </div>
  );
}