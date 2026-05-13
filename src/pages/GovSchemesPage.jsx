import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Search, Filter, ChevronRight, Award, Users, Calendar } from "lucide-react";

const SCHEMES = [
  { id: "1", name: "PM Kisan Samman Nidhi", type: "Central", ministry: "Agriculture", benefit: "₹6,000/year", deadline: "Ongoing", eligibility: ["Small & Marginal Farmers", "Land holding ≤ 2 hectares"], category: "Financial Aid", applicants: "11.8 Crore", description: "Direct income support of ₹6000 per year in three installments to all farmer families with cultivable land." },
  { id: "2", name: "Pradhan Mantri Fasal Bima Yojana", type: "Central", ministry: "Agriculture", benefit: "Upto 100% crop loss coverage", deadline: "31 Jul 2026", eligibility: ["All farmers", "Loanee & Non-loanee"], category: "Insurance", applicants: "5.5 Crore", description: "Comprehensive crop insurance scheme providing financial support to farmers in case of crop failure due to natural calamities, pests and diseases." },
  { id: "3", name: "Kisan Credit Card", type: "Central", ministry: "Finance", benefit: "Low-interest credit upto ₹3 lakh", deadline: "Ongoing", eligibility: ["All farmers", "Fishermen & Animal Husbandry"], category: "Credit", applicants: "7 Crore", description: "Provides farmers with affordable credit for agricultural needs including cultivation, post-harvest expenses and allied activities." },
  { id: "4", name: "PM Krishi Sinchayee Yojana", type: "Central", ministry: "Jal Shakti", benefit: "55% subsidy on drip/sprinkler", deadline: "31 Mar 2027", eligibility: ["All farmers with water source"], category: "Irrigation", applicants: "60 Lakh", description: "Aimed at increasing water use efficiency in agriculture through micro-irrigation technologies like drip and sprinkler systems." },
  { id: "5", name: "Maharashtra Shetkari Sanman Yojana", type: "State", ministry: "Maharashtra Agriculture Dept", benefit: "₹12,000/year additional", deadline: "Ongoing", eligibility: ["Maharashtra farmers only", "PM Kisan beneficiaries"], category: "Financial Aid", applicants: "1.2 Crore", description: "State supplement to PM Kisan, providing additional ₹12,000 per year to Maharashtra farmers on top of central scheme benefits." },
  { id: "6", name: "Soil Health Card Scheme", type: "Central", ministry: "Agriculture", benefit: "Free soil testing & card", deadline: "Ongoing", eligibility: ["All farmers"], category: "Technology", applicants: "23 Crore", description: "Provides every farmer with a Soil Health Card carrying crop-wise recommendations of nutrients and fertilizers required for farms." },
  { id: "7", name: "eNAM - National Agriculture Market", type: "Central", ministry: "Agriculture", benefit: "Better market access", deadline: "Ongoing", eligibility: ["All farmers with produce"], category: "Market", applicants: "1.8 Crore", description: "Pan-India electronic trading portal networking existing APMC mandis to create unified national market for agricultural commodities." },
  { id: "8", name: "Paramparagat Krishi Vikas Yojana", type: "Central", ministry: "Agriculture", benefit: "₹50,000/hectare over 3 years", deadline: "30 Sep 2026", eligibility: ["Farmers adopting organic farming"], category: "Organic", applicants: "5 Lakh", description: "Supports adoption of organic farming practices in cluster mode with financial assistance for transition to organic agriculture." },
];

const CATEGORIES = ["All", "Financial Aid", "Insurance", "Credit", "Irrigation", "Technology", "Market", "Organic"];
const TYPES = ["All", "Central", "State"];

export default function GovSchemesPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [type, setType] = useState("All");
  const [sort, setSort] = useState("relevance");

  const filtered = SCHEMES.filter((s) => {
    const matchCat = category === "All" || s.category === category;
    const matchType = type === "All" || s.type === type;
    const matchSearch = !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchType && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-emerald-50/30 to-white pb-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">


        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
          {/* Sidebar Filters */}
          <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-5 h-fit lg:sticky lg:top-24">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><Filter className="w-4 h-4" /> Filters</h3>
            <div className="mb-5">
              <p className="text-xs font-bold text-gray-500 uppercase mb-2">Type</p>
              <div className="space-y-1">
                {TYPES.map((t) => <label key={t} className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-blue-50 transition-colors">
                  <input type="radio" name="type" checked={type === t} onChange={() => setType(t)} className="accent-blue-600" /><span className="text-sm text-gray-700">{t}</span>
                </label>)}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase mb-2">Category</p>
              <div className="space-y-1">
                {CATEGORIES.map((c) => <label key={c} className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-blue-50 transition-colors">
                  <input type="checkbox" checked={category === c} onChange={() => setCategory(c)} className="accent-blue-600" /><span className="text-sm text-gray-700">{c}</span>
                </label>)}
              </div>
            </div>
            <button onClick={() => { setCategory("All"); setType("All"); setSearch(""); }} className="w-full mt-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm font-semibold rounded-xl transition-colors">Reset Filters</button>
          </div>

          {/* Main Content */}
          <div className="space-y-4">
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-4 shadow-lg border border-blue-100 flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search schemes by name or keyword..." className="w-full pl-12 pr-4 py-3 bg-white border border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
              </div>
              <div className="flex items-center gap-2">
                <label className="text-sm font-semibold text-gray-700 whitespace-nowrap">Sort by:</label>
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="px-4 py-3 bg-white border border-blue-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="relevance">Relevance</option>
                  <option value="name">Name</option>
                  <option value="benefit">Benefit</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {["All", "Central", "State"].map((t) => (
                <button key={t} onClick={() => setType(t)} className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${type === t ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow" : "bg-white text-gray-600 border border-blue-100 hover:bg-blue-50"}`}>{t === "All" ? "All Schemes" : `${t} Schemes`}</button>
              ))}
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-3 border border-blue-100 text-center text-sm">
              Found <strong className="text-blue-600 text-base">{filtered.length}</strong> schemes based on your profile & filters
            </div>

            <div className="space-y-4">
              {filtered.map((scheme) => (
                <div key={scheme.id} onClick={() => navigate(`/gov-schemes/${scheme.id}`)} className="bg-white rounded-2xl shadow-lg border border-blue-50 hover:shadow-xl hover:border-blue-200 transition-all cursor-pointer p-6 group">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${scheme.type === "Central" ? "bg-blue-100 text-blue-700" : "bg-orange-100 text-orange-700"}`}>{scheme.type}</span>
                        <span className="text-xs bg-emerald-100 text-emerald-700 font-semibold px-2.5 py-1 rounded-full">{scheme.category}</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-700 transition-colors mb-1">{scheme.name}</h3>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{scheme.description}</p>
                      <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><Award className="w-3.5 h-3.5 text-emerald-500" /> Benefit: <strong className="text-gray-700">{scheme.benefit}</strong></span>
                        <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-blue-500" /> {scheme.applicants} beneficiaries</span>
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-orange-500" /> Deadline: <strong className="text-gray-700">{scheme.deadline}</strong></span>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-blue-500 transition-colors flex-shrink-0 mt-2" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
