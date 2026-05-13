import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Users, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";

export default function RequestCommunity() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", category: "", description: "", region: "", cropFocus: "", expectedMembers: "" });
  const [submitted, setSubmitted] = useState(false);
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Community request submitted!");
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center">
          <CheckCircle className="w-20 h-20 text-emerald-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Request Submitted!</h2>
          <p className="text-gray-500 mb-6">Your community request is under review. We'll notify you within 2-3 business days.</p>
          <button onClick={() => navigate("/communities")} className="w-full py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold rounded-xl">Back to Communities</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <button onClick={() => navigate("/communities")} className="flex items-center gap-2 text-emerald-600 font-medium mb-6"><ArrowLeft className="w-4 h-4" /> Back to Communities</button>
        <div className="bg-white rounded-3xl shadow-lg border border-emerald-100 p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center"><Users className="w-6 h-6 text-white" /></div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Request New Community</h1>
              <p className="text-sm text-gray-500">Bring farmers with common interests together</p>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Community Name *</label>
              <input name="name" value={form.name} onChange={handleChange} required placeholder="e.g., Vidarbha Cotton Farmers" className="w-full px-4 py-3 border-2 border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Category *</label>
              <select name="category" value={form.category} onChange={handleChange} required className="w-full px-4 py-3 border-2 border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
                <option value="">Select Category</option>
                {["Regional","Crop Specific","Practice Based","Market","Technology","General"].map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Description *</label>
              <textarea name="description" value={form.description} onChange={handleChange} required rows={3} placeholder="What will this community focus on? Who should join?" className="w-full px-4 py-3 border-2 border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Region / State</label>
                <input name="region" value={form.region} onChange={handleChange} placeholder="e.g., Maharashtra" className="w-full px-4 py-3 border-2 border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Crop Focus</label>
                <input name="cropFocus" value={form.cropFocus} onChange={handleChange} placeholder="e.g., Cotton, Rice" className="w-full px-4 py-3 border-2 border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Expected Members</label>
              <input name="expectedMembers" type="number" value={form.expectedMembers} onChange={handleChange} placeholder="e.g., 500" className="w-full px-4 py-3 border-2 border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
            </div>
            <button type="submit" className="w-full py-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold rounded-xl shadow-lg hover:scale-105 transition-all">Submit Request</button>
          </form>
        </div>
      </div>
    </div>
  );
}
