import { useState } from "react";
import { TrendingUp, TrendingDown, RefreshCw, Download, Search, Filter } from "lucide-react";

const MOCK_PRICES = [
  { state: "Maharashtra", market: "APMC Pune", commodity: "Tomato", min: 800, modal: 1200, max: 1500, unit: "Quintal", date: "12/05/2026", trend: "up" },
  { state: "Maharashtra", market: "APMC Nashik", commodity: "Onion", min: 600, modal: 800, max: 950, unit: "Quintal", date: "12/05/2026", trend: "down" },
  { state: "Maharashtra", market: "APMC Pune", commodity: "Potato", min: 400, modal: 600, max: 750, unit: "Quintal", date: "12/05/2026", trend: "up" },
  { state: "Maharashtra", market: "APMC Mumbai", commodity: "Rice", min: 1800, modal: 2100, max: 2400, unit: "Quintal", date: "12/05/2026", trend: "stable" },
  { state: "Maharashtra", market: "APMC Pune", commodity: "Wheat", min: 1900, modal: 2200, max: 2500, unit: "Quintal", date: "12/05/2026", trend: "up" },
  { state: "Uttar Pradesh", market: "APMC Lucknow", commodity: "Sugarcane", min: 300, modal: 350, max: 400, unit: "Quintal", date: "12/05/2026", trend: "stable" },
  { state: "Punjab", market: "APMC Amritsar", commodity: "Wheat", min: 2000, modal: 2250, max: 2550, unit: "Quintal", date: "12/05/2026", trend: "up" },
  { state: "Maharashtra", market: "APMC Kolhapur", commodity: "Soybean", min: 4000, modal: 4500, max: 5000, unit: "Quintal", date: "12/05/2026", trend: "up" },
  { state: "Rajasthan", market: "APMC Jaipur", commodity: "Mustard", min: 5000, modal: 5500, max: 6000, unit: "Quintal", date: "12/05/2026", trend: "down" },
  { state: "Maharashtra", market: "APMC Aurangabad", commodity: "Cotton", min: 6000, modal: 6800, max: 7500, unit: "Quintal", date: "12/05/2026", trend: "up" },
  { state: "Gujarat", market: "APMC Ahmedabad", commodity: "Groundnut", min: 4500, modal: 5200, max: 5800, unit: "Quintal", date: "12/05/2026", trend: "stable" },
  { state: "Karnataka", market: "APMC Bangalore", commodity: "Maize", min: 1600, modal: 1900, max: 2200, unit: "Quintal", date: "12/05/2026", trend: "up" },
  { state: "Maharashtra", market: "APMC Satara", commodity: "Cabbage", min: 300, modal: 500, max: 700, unit: "Quintal", date: "12/05/2026", trend: "down" },
  { state: "Madhya Pradesh", market: "APMC Indore", commodity: "Soybean", min: 3800, modal: 4300, max: 4800, unit: "Quintal", date: "12/05/2026", trend: "stable" },
  { state: "Maharashtra", market: "APMC Sangli", commodity: "Turmeric", min: 7000, modal: 8500, max: 9500, unit: "Quintal", date: "12/05/2026", trend: "up" },
];

const STATES = ["All", ...new Set(MOCK_PRICES.map((p) => p.state))];
const COMMODITIES = ["All", ...new Set(MOCK_PRICES.map((p) => p.commodity))];

export default function MarketPricesPage() {
  const [search, setSearch] = useState("");
  const [selectedState, setSelectedState] = useState("All");
  const [selectedCommodity, setSelectedCommodity] = useState("All");

  const filtered = MOCK_PRICES.filter((p) => {
    const matchState = selectedState === "All" || p.state === selectedState;
    const matchCommodity = selectedCommodity === "All" || p.commodity === selectedCommodity;
    const matchSearch = !search || [p.commodity, p.market, p.state].some((v) => v.toLowerCase().includes(search.toLowerCase()));
    return matchState && matchCommodity && matchSearch;
  });

  const exportCSV = () => {
    const rows = [["State", "APMC", "Commodity", "Min", "Modal", "Max", "Unit", "Date"], ...filtered.map((p) => [p.state, p.market, p.commodity, p.min, p.modal, p.max, p.unit, p.date])];
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" })), download: "market-prices.csv" });
    a.click();
  };

  const TrendIcon = ({ trend }) => trend === "up" ? <TrendingUp className="w-4 h-4 text-emerald-600 inline" /> : trend === "down" ? <TrendingDown className="w-4 h-4 text-red-500 inline" /> : <span className="text-gray-400">—</span>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">


        <div className="bg-white rounded-2xl border border-green-200 shadow p-5 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3">
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">State</label>
              <select value={selectedState} onChange={(e) => setSelectedState(e.target.value)} className="w-full p-2 border-2 border-green-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:outline-none">
                {STATES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">Commodity</label>
              <select value={selectedCommodity} onChange={(e) => setSelectedCommodity(e.target.value)} className="w-full p-2 border-2 border-green-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:outline-none">
                {COMMODITIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="w-full pl-9 p-2 border-2 border-green-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:outline-none" />
              </div>
            </div>
            <div className="flex items-end gap-2">
              <button onClick={exportCSV} className="flex-1 flex items-center justify-center gap-1 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition"><Download className="w-4 h-4" /> Export</button>
              <button onClick={() => { setSearch(""); setSelectedState("All"); setSelectedCommodity("All"); }} className="flex-1 flex items-center justify-center gap-1 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm font-semibold rounded-lg transition"><Filter className="w-4 h-4" /> Reset</button>
            </div>
          </div>
          <p className="text-xs text-gray-500">Showing <strong>{filtered.length}</strong> of {MOCK_PRICES.length} records</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-100 border-b-2 border-gray-200">
                  {["State", "APMC", "Commodity", "Min (₹)", "Modal (₹)", "Max (₹)", "Unit", "Trend", "Date"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left font-bold text-gray-700">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.length > 0 ? filtered.map((p, i) => (
                  <tr key={i} className={`hover:bg-gray-50 transition-colors ${p.state === "Maharashtra" ? "bg-green-50/40" : ""}`}>
                    <td className="px-4 py-3">{p.state}{p.state === "Maharashtra" && <span className="ml-1 text-xs bg-green-600 text-white px-1.5 py-0.5 rounded">⭐</span>}</td>
                    <td className="px-4 py-3 text-blue-700 font-medium">{p.market}</td>
                    <td className="px-4 py-3 font-semibold text-gray-800">{p.commodity}</td>
                    <td className="px-4 py-3">{p.min.toLocaleString()}</td>
                    <td className="px-4 py-3 font-bold text-emerald-600">{p.modal.toLocaleString()}</td>
                    <td className="px-4 py-3">{p.max.toLocaleString()}</td>
                    <td className="px-4 py-3 text-gray-500">{p.unit}</td>
                    <td className="px-4 py-3"><TrendIcon trend={p.trend} /></td>
                    <td className="px-4 py-3 text-gray-500">{p.date}</td>
                  </tr>
                )) : (
                  <tr><td colSpan="9" className="text-center py-12 text-gray-400">No data found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
