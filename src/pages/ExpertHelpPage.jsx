import { useState } from "react";
import { Users, Star, MessageSquare, Phone, Award, Search, Filter } from "lucide-react";
import toast from "react-hot-toast";

const EXPERTS = [
  { id: 1, name: "Dr. Anjali Sharma", specialization: "Soil Science & Crop Nutrition", experience: "15 years", rating: 4.9, reviews: 234, location: "Pune, Maharashtra", languages: ["Hindi", "Marathi", "English"], availability: "Available Today", fee: "₹500/consultation", image: "https://i.pravatar.cc/150?img=47", tags: ["soil health", "fertilizers", "organic farming"] },
  { id: 2, name: "Dr. Rajesh Patil", specialization: "Plant Pathology & Pest Management", experience: "12 years", rating: 4.7, reviews: 189, location: "Nashik, Maharashtra", languages: ["Marathi", "Hindi"], availability: "Available Tomorrow", fee: "₹600/consultation", image: "https://i.pravatar.cc/150?img=12", tags: ["pest control", "disease", "fungicide"] },
  { id: 3, name: "Prof. Meena Devi", specialization: "Organic Farming & Sustainable Agriculture", experience: "20 years", rating: 4.8, reviews: 312, location: "Bengaluru, Karnataka", languages: ["English", "Kannada", "Hindi"], availability: "Available Today", fee: "₹800/consultation", image: "https://i.pravatar.cc/150?img=45", tags: ["organic", "sustainable", "certification"] },
  { id: 4, name: "Dr. Suresh Reddy", specialization: "Irrigation & Water Management", experience: "18 years", rating: 4.6, reviews: 145, location: "Hyderabad, Telangana", languages: ["Telugu", "Hindi", "English"], availability: "Busy till 5 PM", fee: "₹700/consultation", image: "https://i.pravatar.cc/150?img=15", tags: ["drip irrigation", "water saving", "PMKSY"] },
  { id: 5, name: "Dr. Priya Iyer", specialization: "Horticulture & Fruit Crops", experience: "10 years", rating: 4.5, reviews: 98, location: "Coimbatore, Tamil Nadu", languages: ["Tamil", "English", "Hindi"], availability: "Available Today", fee: "₹550/consultation", image: "https://i.pravatar.cc/150?img=44", tags: ["mango", "horticulture", "fruit crops"] },
  { id: 6, name: "Dr. Amarjeet Singh", specialization: "Crop Breeding & Seed Technology", experience: "22 years", rating: 4.9, reviews: 412, location: "Ludhiana, Punjab", languages: ["Punjabi", "Hindi", "English"], availability: "Available Today", fee: "₹900/consultation", image: "https://i.pravatar.cc/150?img=11", tags: ["seeds", "varieties", "breeding"] },
];

const SPECIALIZATIONS = ["All", "Soil Science", "Plant Pathology", "Organic Farming", "Irrigation", "Horticulture", "Crop Breeding"];

export default function ExpertHelpPage() {
  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = EXPERTS.filter((e) => {
    const matchSpec = specialization === "All" || e.specialization.toLowerCase().includes(specialization.toLowerCase());
    const matchSearch = !search || e.name.toLowerCase().includes(search.toLowerCase()) || e.specialization.toLowerCase().includes(search.toLowerCase()) || e.tags.some((t) => t.includes(search.toLowerCase()));
    return matchSpec && matchSearch;
  });

  const Stars = ({ rating }) => (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => <Star key={s} className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-200"}`} />)}
      <span className="text-xs text-gray-600 ml-1">{rating} ({filtered.find((e) => e.rating === rating)?.reviews || ""})</span>
    </span>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white px-4 py-8">
      <div className="max-w-7xl mx-auto">


        {/* Search & Filter */}
        <div className="bg-white rounded-2xl shadow-lg border border-purple-100 p-5 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, specialization, or topic..." className="w-full pl-12 pr-4 py-3 border-2 border-purple-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
            </div>
            <div className="flex gap-2 flex-wrap">
              {SPECIALIZATIONS.map((s) => <button key={s} onClick={() => setSpecialization(s)} className={`px-3 py-2 rounded-full text-xs font-semibold transition-all ${specialization === s ? "bg-purple-600 text-white" : "bg-purple-50 text-purple-600 hover:bg-purple-100"}`}>{s}</button>)}
            </div>
          </div>
        </div>

        {/* Expert Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((expert) => (
            <div key={expert.id} className="bg-white rounded-2xl shadow-lg border border-purple-50 hover:shadow-2xl hover:border-purple-200 transition-all duration-300 overflow-hidden">
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <img src={expert.image} alt={expert.name} className="w-16 h-16 rounded-2xl object-cover shadow-md" />
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 text-lg leading-tight">{expert.name}</h3>
                    <p className="text-purple-600 text-sm font-medium">{expert.specialization}</p>
                    <p className="text-gray-400 text-xs mt-0.5">{expert.experience} experience • {expert.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((s) => <Star key={s} className={`w-4 h-4 ${s <= Math.round(expert.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-200"}`} />)}
                  <span className="text-sm text-gray-600 ml-1">{expert.rating} ({expert.reviews} reviews)</span>
                </div>
                <div className="flex flex-wrap gap-1 mb-4">
                  {expert.tags.map((tag) => <span key={tag} className="text-xs bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full">#{tag}</span>)}
                </div>
                <div className="flex items-center justify-between mb-4 text-sm">
                  <span className={`font-semibold ${expert.availability.startsWith("Available") ? "text-emerald-600" : "text-orange-500"}`}>● {expert.availability}</span>
                  <span className="font-bold text-gray-800">{expert.fee}</span>
                </div>
                <div className="flex gap-2 text-xs text-gray-500 mb-4">
                  <span>Languages: {expert.languages.join(", ")}</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setSelected(expert); toast.success(`Consultation request sent to ${expert.name}!`); }} className="flex-1 py-2.5 bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-bold rounded-xl text-sm hover:scale-105 transition-all flex items-center justify-center gap-1">
                    <MessageSquare className="w-4 h-4" /> Consult Now
                  </button>
                  <button onClick={() => toast.success("Calling expert...")} className="p-2.5 bg-purple-50 text-purple-600 rounded-xl hover:bg-purple-100 transition-colors">
                    <Phone className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <Users className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p className="text-lg font-semibold">No experts found</p>
            <p className="text-sm">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
