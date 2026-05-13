import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Upload, ArrowLeft, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";

export default function CreateListingPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", category: "", quantity: "", unit: "Quintal", price: "", description: "", location: "", contactName: "", contactMobile: "" });
  const [image, setImage] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("🎉 Listing created successfully!");
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center">
          <CheckCircle className="w-20 h-20 text-emerald-500 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Listing Created!</h2>
          <p className="text-gray-500 mb-6">Your crop listing is now live on AgriMitra Marketplace. Buyers can contact you directly.</p>
          <div className="flex gap-3">
            <button onClick={() => navigate("/marketplace")} className="flex-1 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold rounded-xl">View Marketplace</button>
            <button onClick={() => { setSubmitted(false); setForm({ title:"",category:"",quantity:"",unit:"Quintal",price:"",description:"",location:"",contactName:"",contactMobile:"" }); }} className="flex-1 py-3 bg-gray-100 text-gray-600 font-bold rounded-xl">New Listing</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <button onClick={() => navigate("/marketplace")} className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Marketplace
        </button>

        <div className="bg-white rounded-3xl shadow-lg border border-emerald-100 p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Create Crop Listing</h1>
              <p className="text-sm text-gray-500">Sell your crop directly to buyers at fair market prices</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Crop Info */}
            <div>
              <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4 flex items-center gap-2"><span className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xs font-bold">1</span> Crop Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Listing Title *</label>
                  <input name="title" value={form.title} onChange={handleChange} required placeholder="e.g., Fresh Organic Tomatoes - Grade A" className="w-full px-4 py-3 border-2 border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Category *</label>
                  <select name="category" value={form.category} onChange={handleChange} required className="w-full px-4 py-3 border-2 border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
                    <option value="">Select Category</option>
                    {["Vegetables","Fruits","Grains","Pulses","Spices","Cash Crops","Dairy","Other"].map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Location *</label>
                  <input name="location" value={form.location} onChange={handleChange} required placeholder="e.g., Pune, Maharashtra" className="w-full px-4 py-3 border-2 border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
              </div>
            </div>

            {/* Quantity & Price */}
            <div>
              <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4 flex items-center gap-2"><span className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xs font-bold">2</span> Quantity & Price</h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Quantity *</label>
                  <input name="quantity" type="number" value={form.quantity} onChange={handleChange} required placeholder="e.g., 10" className="w-full px-4 py-3 border-2 border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Unit</label>
                  <select name="unit" value={form.unit} onChange={handleChange} className="w-full px-4 py-3 border-2 border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
                    {["Quintal","Kg","Tonne","Box","Dozen"].map((u) => <option key={u}>{u}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Price (₹) *</label>
                  <input name="price" type="number" value={form.price} onChange={handleChange} required placeholder="per unit" className="w-full px-4 py-3 border-2 border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={3} placeholder="Describe quality, harvest date, storage conditions..." className="w-full px-4 py-3 border-2 border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none" />
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Crop Photo</label>
              <div onClick={() => document.getElementById("listing-img").click()} className="border-2 border-dashed border-emerald-300 rounded-xl p-6 text-center cursor-pointer hover:border-emerald-500 hover:bg-emerald-50 transition-all">
                {image ? <p className="text-emerald-600 font-medium">✓ {image.name}</p> : <>
                  <Upload className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Click to upload crop photo</p>
                </>}
                <input id="listing-img" type="file" accept="image/*" className="hidden" onChange={(e) => setImage(e.target.files[0])} />
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4 flex items-center gap-2"><span className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xs font-bold">3</span> Contact Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Your Name *</label>
                  <input name="contactName" value={form.contactName} onChange={handleChange} required placeholder="Full name" className="w-full px-4 py-3 border-2 border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Mobile *</label>
                  <input name="contactMobile" value={form.contactMobile} onChange={handleChange} required placeholder="10-digit mobile" type="tel" className="w-full px-4 py-3 border-2 border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
              </div>
            </div>

            <button type="submit" className="w-full py-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all text-lg">
              🌱 Publish Listing
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
