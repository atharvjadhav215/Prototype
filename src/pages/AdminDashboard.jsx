import { useState } from "react";
import { Users, ShoppingCart, BookOpen, TrendingUp, MessageSquare, AlertTriangle, CheckCircle, XCircle, Eye, Trash2, Shield } from "lucide-react";
import toast from "react-hot-toast";

const STATS = [
  { icon: Users, label: "Total Users", value: "12,847", change: "+234 this week", color: "from-blue-500 to-indigo-600", bg: "bg-blue-50" },
  { icon: ShoppingCart, label: "Active Listings", value: "3,421", change: "+89 today", color: "from-rose-500 to-pink-600", bg: "bg-rose-50" },
  { icon: BookOpen, label: "Scheme Applications", value: "8,934", change: "+412 this month", color: "from-amber-500 to-orange-600", bg: "bg-amber-50" },
  { icon: TrendingUp, label: "Market Queries", value: "45,231", change: "+1.2K today", color: "from-emerald-500 to-green-600", bg: "bg-emerald-50" },
  { icon: MessageSquare, label: "Community Posts", value: "2,156", change: "+67 today", color: "from-purple-500 to-fuchsia-600", bg: "bg-purple-50" },
  { icon: AlertTriangle, label: "Pending Reports", value: "23", change: "3 urgent", color: "from-red-500 to-rose-600", bg: "bg-red-50" },
];

const COMMUNITY_REQUESTS = [
  { id: 1, name: "Vidarbha Cotton Farmers", requester: "Vijay Desai", region: "Vidarbha, MH", members: 120, status: "pending", date: "10 May 2026" },
  { id: 2, name: "Organic Vegetable Growers - Pune", requester: "Priya Kulkarni", region: "Pune, MH", members: 85, status: "pending", date: "11 May 2026" },
  { id: 3, name: "Punjab Wheat Alliance", requester: "Gurpreet Singh", region: "Punjab", members: 340, status: "approved", date: "09 May 2026" },
  { id: 4, name: "Tamil Nadu Rice Farmers", requester: "Lakshmi Devi", region: "Tamil Nadu", members: 200, status: "rejected", date: "08 May 2026" },
];

const RECENT_USERS = [
  { name: "Ramesh Kumar", role: "farmer", location: "Pune, MH", joined: "Today", status: "active" },
  { name: "Priya Sharma", role: "expert", location: "Nashik, MH", joined: "Yesterday", status: "active" },
  { name: "Suresh Patil", role: "farmer", location: "Aurangabad, MH", joined: "2 days ago", status: "active" },
  { name: "Anita Reddy", role: "farmer", location: "Hyderabad, TS", joined: "3 days ago", status: "inactive" },
  { name: "Vijay Singh", role: "expert", location: "Ludhiana, PB", joined: "4 days ago", status: "active" },
];

export default function AdminDashboard() {
  const [requests, setRequests] = useState(COMMUNITY_REQUESTS);
  const [activeTab, setActiveTab] = useState("overview");

  const handleRequest = (id, action) => {
    setRequests((prev) => prev.map((r) => r.id === id ? { ...r, status: action } : r));
    toast.success(`Community request ${action}!`);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-800 flex items-center gap-3">
              <Shield className="w-9 h-9 text-red-600" /> Admin Dashboard
            </h1>
            <p className="text-gray-500 mt-1">AgriMitra platform management & oversight</p>
          </div>
          <span className="bg-red-100 text-red-700 text-sm font-bold px-4 py-2 rounded-full">Admin Access</span>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {["overview", "community requests", "users"].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all capitalize ${activeTab === tab ? "bg-red-600 text-white shadow" : "bg-white text-gray-600 border border-red-100 hover:bg-red-50"}`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === "overview" && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {STATS.map(({ icon: Icon, label, value, change, color, bg }) => (
                <div key={label} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 hover:shadow-xl transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className={`text-xs font-semibold ${color.includes("red") ? "text-red-500" : "text-emerald-600"}`}>{change}</span>
                  </div>
                  <p className="text-3xl font-extrabold text-gray-800">{value}</p>
                  <p className="text-sm text-gray-500 mt-1">{label}</p>
                </div>
              ))}
            </div>

            {/* Pending Community Requests quick view */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">⏳ Pending Community Requests</h2>
              <div className="space-y-3">
                {requests.filter((r) => r.status === "pending").map((r) => (
                  <div key={r.id} className="flex items-center justify-between p-4 bg-amber-50 rounded-xl border border-amber-100">
                    <div>
                      <p className="font-semibold text-gray-800">{r.name}</p>
                      <p className="text-sm text-gray-500">by {r.requester} • {r.region} • {r.date}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleRequest(r.id, "approved")} className="p-2 bg-emerald-100 text-emerald-600 rounded-lg hover:bg-emerald-200 transition-colors"><CheckCircle className="w-5 h-5" /></button>
                      <button onClick={() => handleRequest(r.id, "rejected")} className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"><XCircle className="w-5 h-5" /></button>
                    </div>
                  </div>
                ))}
                {requests.filter((r) => r.status === "pending").length === 0 && (
                  <p className="text-center text-gray-400 py-4">No pending requests</p>
                )}
              </div>
            </div>
          </>
        )}

        {/* Community Requests Tab */}
        {activeTab === "community requests" && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-800">Community Requests</h2>
              <p className="text-sm text-gray-500 mt-1">{requests.filter((r) => r.status === "pending").length} pending approval</p>
            </div>
            <div className="divide-y divide-gray-100">
              {requests.map((r) => (
                <div key={r.id} className="flex items-center justify-between p-5 hover:bg-gray-50 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-gray-800">{r.name}</p>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${r.status === "pending" ? "bg-amber-100 text-amber-700" : r.status === "approved" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
                        {r.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">Requested by <strong>{r.requester}</strong> • {r.region} • {r.members} expected members • {r.date}</p>
                  </div>
                  {r.status === "pending" && (
                    <div className="flex gap-2 ml-4">
                      <button onClick={() => handleRequest(r.id, "approved")} className="flex items-center gap-1 px-3 py-1.5 bg-emerald-100 text-emerald-700 text-sm font-semibold rounded-lg hover:bg-emerald-200 transition-colors">
                        <CheckCircle className="w-4 h-4" /> Approve
                      </button>
                      <button onClick={() => handleRequest(r.id, "rejected")} className="flex items-center gap-1 px-3 py-1.5 bg-red-100 text-red-700 text-sm font-semibold rounded-lg hover:bg-red-200 transition-colors">
                        <XCircle className="w-4 h-4" /> Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-800">Recent Users</h2>
              <p className="text-sm text-gray-500 mt-1">Latest registered users on AgriMitra</p>
            </div>
            <div className="divide-y divide-gray-100">
              {RECENT_USERS.map((u, i) => (
                <div key={i} className="flex items-center justify-between p-5 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center text-white font-bold">{u.name.charAt(0)}</div>
                    <div>
                      <p className="font-semibold text-gray-800">{u.name}</p>
                      <p className="text-sm text-gray-500 capitalize">{u.role} • {u.location} • Joined {u.joined}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${u.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-500"}`}>{u.status}</span>
                    <button onClick={() => toast("Viewing user profile...")} className="p-2 text-gray-400 hover:text-blue-500 transition-colors"><Eye className="w-4 h-4" /></button>
                    <button onClick={() => toast.error("User removed (demo)")} className="p-2 text-gray-400 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
