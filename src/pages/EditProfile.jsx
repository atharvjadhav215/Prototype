import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { ArrowLeft, Save, User } from "lucide-react";
import toast from "react-hot-toast";

export default function EditProfile() {
  const navigate = useNavigate();
  const { user, login } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "Atharv Jadhav",
    mobile: user?.mobile || "9876543210",
    email: user?.email || "jadhavatharv215@gmail.com",
    state: user?.state || "Maharashtra",
    district: user?.district || "Pune",
    cropType: user?.cropType || "Rice",
    landSize: user?.landSize || "3.5",
    category: user?.category || "Small",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ ...user, ...form });
    toast.success("✅ Profile updated successfully!");
    navigate("/profile");
  };

  const fields = [
    { name: "name", label: "Full Name", type: "text", placeholder: "Your full name" },
    { name: "mobile", label: "Mobile Number", type: "tel", placeholder: "10-digit mobile" },
    { name: "email", label: "Email Address", type: "email", placeholder: "your@email.com" },
    { name: "state", label: "State", type: "text", placeholder: "e.g. Maharashtra" },
    { name: "district", label: "District", type: "text", placeholder: "e.g. Pune" },
    { name: "cropType", label: "Primary Crop", type: "text", placeholder: "e.g. Rice, Wheat" },
    { name: "landSize", label: "Land Size (Acres)", type: "number", placeholder: "e.g. 3.5" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <button onClick={() => navigate("/profile")} className="flex items-center gap-2 text-emerald-600 font-medium mb-6 hover:text-emerald-700 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Profile
        </button>

        <div className="bg-white rounded-3xl shadow-xl border border-emerald-100 p-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
              {form.name?.charAt(0) || "R"}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Edit Profile</h1>
              <p className="text-sm text-gray-500">Update your farming profile details</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {fields.map(({ name, label, type, placeholder }) => (
                <div key={name}>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
                  <input
                    name={name} type={type} value={form[name]} onChange={handleChange}
                    placeholder={placeholder}
                    className="w-full px-4 py-3 border-2 border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category</label>
                <select name="category" value={form.category} onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition">
                  {["Small", "Marginal", "SC", "ST", "OBC", "General"].map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button type="submit" className="flex-1 py-3.5 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold rounded-xl shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2">
                <Save className="w-5 h-5" /> Save Changes
              </button>
              <button type="button" onClick={() => navigate("/profile")} className="flex-1 py-3.5 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-all">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
