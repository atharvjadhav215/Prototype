import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Store, Search, Filter, Star, MapPin, Tag, Plus, ShoppingCart } from "lucide-react";
import toast from "react-hot-toast";

const LISTINGS = [
  { id: 1, title: "Fresh Organic Tomatoes", seller: "Ramesh Kumar", location: "Pune, Maharashtra", price: 1200, unit: "per quintal", category: "Vegetables", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&q=80", rating: 4.5, reviews: 23, qty: "10 Quintal", posted: "2 hours ago" },
  { id: 2, title: "Basmati Rice - Premium Grade", seller: "Gurpreet Singh", location: "Amritsar, Punjab", price: 4500, unit: "per quintal", category: "Grains", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80", rating: 4.8, reviews: 56, qty: "50 Quintal", posted: "5 hours ago" },
  { id: 3, title: "White Onion - Nashik", seller: "Suresh Patil", location: "Nashik, Maharashtra", price: 800, unit: "per quintal", category: "Vegetables", image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=400&q=80", rating: 4.2, reviews: 14, qty: "100 Quintal", posted: "1 day ago" },
  { id: 4, title: "Organic Cotton Bales", seller: "Vijay Desai", location: "Akola, Maharashtra", price: 6500, unit: "per quintal", category: "Cash Crops", image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=400&q=80", rating: 4.6, reviews: 31, qty: "20 Quintal", posted: "2 days ago" },
  { id: 5, title: "Fresh Alphonso Mangoes", seller: "Nilesh Ranade", location: "Ratnagiri, Maharashtra", price: 8000, unit: "per quintal", category: "Fruits", image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&q=80", rating: 4.9, reviews: 87, qty: "5 Quintal", posted: "3 hours ago" },
  { id: 6, title: "Wheat - MP Sharbati", seller: "Rajesh Sharma", location: "Indore, Madhya Pradesh", price: 2300, unit: "per quintal", category: "Grains", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&q=80", rating: 4.4, reviews: 19, qty: "200 Quintal", posted: "1 day ago" },
  { id: 7, title: "Turmeric Powder", seller: "Anand Reddy", location: "Sangli, Maharashtra", price: 9000, unit: "per quintal", category: "Spices", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80", rating: 4.7, reviews: 42, qty: "15 Quintal", posted: "6 hours ago" },
  { id: 8, title: "Green Chilli - Fresh", seller: "Lakshmi Devi", location: "Guntur, Andhra Pradesh", price: 2000, unit: "per quintal", category: "Vegetables", image: "https://images.unsplash.com/photo-1526346698789-22fd84314424?w=400&q=80", rating: 4.3, reviews: 28, qty: "8 Quintal", posted: "4 hours ago" },
];

const CATEGORIES = ["All", "Vegetables", "Fruits", "Grains", "Cash Crops", "Spices"];

export default function MarketplacePage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = LISTINGS.filter((l) => {
    const matchCat = selectedCategory === "All" || l.category === selectedCategory;
    const matchSearch = !search || l.title.toLowerCase().includes(search.toLowerCase()) || l.location.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const Stars = ({ rating }) => (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => <Star key={s} className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-200"}`} />)}
    </span>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-white px-4 py-8">
      <div className="max-w-7xl mx-auto">


        {/* Search & Filters */}
        <div className="bg-white rounded-2xl shadow-lg border border-rose-100 p-5 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search crops, location..." className="w-full pl-12 pr-4 py-3 border-2 border-rose-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-400" />
            </div>
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.map((c) => (
                <button key={c} onClick={() => setSelectedCategory(c)} className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${selectedCategory === c ? "bg-rose-500 text-white shadow-md" : "bg-rose-50 text-rose-600 hover:bg-rose-100"}`}>{c}</button>
              ))}
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-3">{filtered.length} listings found</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((listing) => (
            <div key={listing.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer group">
              <div className="relative h-48 overflow-hidden">
                <img src={listing.image} alt={listing.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-xs font-bold text-gray-700 px-2 py-1 rounded-full">{listing.category}</span>
                <span className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-full">{listing.qty} Available</span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-800 text-base mb-1 line-clamp-2">{listing.title}</h3>
                <div className="flex items-center gap-1 text-gray-500 text-xs mb-2"><MapPin className="w-3.5 h-3.5" />{listing.location}</div>
                <div className="flex items-center gap-2 mb-3">
                  <Stars rating={listing.rating} />
                  <span className="text-xs text-gray-400">({listing.reviews})</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-extrabold text-emerald-600">₹{listing.price.toLocaleString()}</span>
                    <span className="text-xs text-gray-400 ml-1">{listing.unit}</span>
                  </div>
                  <button onClick={() => toast.success("Added to cart!")} className="p-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-xl transition-colors">
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-2">by {listing.seller} • {listing.posted}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
