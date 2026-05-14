import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { User, MapPin, Phone, Mail, Leaf, Edit, Award, TrendingUp, ShoppingCart, Star } from "lucide-react";

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const STATS = [
    { icon: Leaf, label: "Crops Grown", value: "6", color: "from-emerald-400 to-green-600" },
    { icon: TrendingUp, label: "Market Sales", value: "₹1.8L", color: "from-orange-400 to-red-500" },
    { icon: ShoppingCart, label: "Active Listings", value: "3", color: "from-rose-400 to-pink-600" },
    { icon: Star, label: "Expert Consults", value: "8", color: "from-purple-400 to-fuchsia-600" },
  ];

  const ACTIVITY = [
    { action: "Posted in Maharashtra Farmers community", time: "2 hours ago", type: "community" },
    { action: "Checked market price for Onion — APMC Nashik", time: "5 hours ago", type: "market" },
    { action: "Uploaded crop photo for analysis (Tomato)", time: "1 day ago", type: "analysis" },
    { action: "Consulted Dr. Anjali Sharma about soil health", time: "2 days ago", type: "expert" },
    { action: "Applied for PM Kisan Samman Nidhi scheme", time: "3 days ago", type: "scheme" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white px-4 py-8">
      <div className="max-w-5xl mx-auto">
        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-emerald-100 overflow-hidden mb-6">
          <div className="h-32 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-600" />
          <div className="px-8 pb-8">
            <div className="flex flex-col md:flex-row items-start md:items-end gap-4 -mt-12 mb-6">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-white text-4xl font-extrabold shadow-xl border-4 border-white">
                {user?.name?.charAt(0) || "R"}
              </div>
              <div className="flex-1 pt-4 md:pt-0 mt-3">
                <h1 className="text-3xl font-bold text-gray-800">{user?.name || "Atharv Jadhav"}</h1>
                <p className="text-emerald-600 font-semibold capitalize">{user?.role || "Farmer"} • AgriMitra Member</p>
              </div>
              <button onClick={() => navigate("/profile/edit")} className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold rounded-full shadow-lg hover:scale-105 transition-transform">
                <Edit className="w-4 h-4" /> Edit Profile
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {[
                { icon: Phone, label: "Mobile", value: user?.mobile || "9876543210" },
                { icon: Mail, label: "Email", value: user?.email || "jadhavatharv215@gmail.com" },
                { icon: MapPin, label: "Location", value: `${user?.district || "Pune"}, ${user?.state || "Maharashtra"}` },
                { icon: Leaf, label: "Crop Type", value: user?.cropType || "Rice, Wheat" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center"><Icon className="w-5 h-5 text-emerald-600" /></div>
                  <div><p className="text-xs text-gray-500 font-medium">{label}</p><p className="font-semibold text-gray-800">{value}</p></div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 mb-2">
              {[
                { label: "Land Size", value: `${user?.landSize || 3.5} Acres` },
                { label: "Category", value: user?.category || "Small Farmer" },
              ].map(({ label, value }) => (
                <div key={label} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center">
                  <p className="text-xs text-gray-400 font-medium mb-1">{label}</p>
                  <p className="font-bold text-gray-800">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Stats */}
          <div className="bg-white rounded-3xl shadow-lg border border-emerald-100 p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2"><Award className="w-5 h-5 text-emerald-600" /> My Stats</h2>
            <div className="grid grid-cols-2 gap-4">
              {STATS.map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="text-center p-4 bg-gradient-to-br from-gray-50 to-emerald-50 rounded-2xl border border-emerald-50">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-2 shadow`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-2xl font-extrabold text-gray-800">{value}</p>
                  <p className="text-xs text-gray-500 font-medium">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-3xl shadow-lg border border-emerald-100 p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">🕒 Recent Activity</h2>
            <div className="space-y-3">
              {ACTIVITY.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                  <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${item.type === "community" ? "bg-emerald-500" : item.type === "market" ? "bg-orange-500" : item.type === "analysis" ? "bg-blue-500" : item.type === "expert" ? "bg-purple-500" : "bg-yellow-500"}`} />
                  <div>
                    <p className="text-sm text-gray-700">{item.action}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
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
