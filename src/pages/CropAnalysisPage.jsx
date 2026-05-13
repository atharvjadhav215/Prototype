import { useState, useRef } from "react";
import { Upload, ScanLine, CheckCircle, AlertTriangle, Leaf, Droplets, Bug, TrendingUp, Camera, X } from "lucide-react";

const MOCK_RESULTS = {
  healthy: {
    status: "Healthy",
    confidence: 94,
    color: "emerald",
    disease: null,
    recommendations: [
      "Maintain current irrigation schedule (5-7 cm water level)",
      "Apply top dressing of Urea at 30 kg/acre after 21 days",
      "Monitor for early signs of Brown Planthopper",
      "Ensure proper drainage to avoid waterlogging",
    ],
    nutrients: { N: 85, P: 70, K: 90, moisture: 75 },
  },
  diseased: {
    status: "Disease Detected",
    confidence: 87,
    color: "red",
    disease: "Leaf Blast (Pyricularia oryzae)",
    severity: "Moderate",
    recommendations: [
      "Apply Tricyclazole 75% WP @ 0.6g/litre of water immediately",
      "Avoid excess nitrogen application",
      "Ensure proper field drainage",
      "Remove and destroy infected plant parts",
      "Repeat spray after 10-12 days if needed",
    ],
    nutrients: { N: 45, P: 60, K: 55, moisture: 80 },
  },
};

export default function CropAnalysisPage() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [cropType, setCropType] = useState("rice");
  const fileRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFile(e.dataTransfer.files[0]);
  };

  const analyze = async () => {
    if (!preview) return;
    setAnalyzing(true);
    await new Promise((r) => setTimeout(r, 2500));
    // randomly pick healthy or diseased for demo
    setResult(Math.random() > 0.5 ? MOCK_RESULTS.healthy : MOCK_RESULTS.diseased);
    setAnalyzing(false);
  };

  const reset = () => { setImage(null); setPreview(null); setResult(null); };

  const NutrientBar = ({ label, value, color }) => (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600 font-medium">{label}</span>
        <span className="font-bold text-gray-800">{value}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div className={`h-2.5 rounded-full bg-gradient-to-r ${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white px-4 py-8">
      <div className="max-w-5xl mx-auto">


        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload */}
          <div className="bg-white rounded-3xl shadow-lg border border-emerald-100 p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2"><Camera className="w-5 h-5 text-emerald-600" /> Upload Crop Image</h2>

            {/* Crop Type */}
            <div className="mb-4">
              <label className="text-sm font-semibold text-gray-700 mb-2 block">Select Crop Type</label>
              <select value={cropType} onChange={(e) => setCropType(e.target.value)}
                className="w-full px-3 py-2.5 border-2 border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
                <option value="rice">Rice / Paddy</option>
                <option value="wheat">Wheat</option>
                <option value="tomato">Tomato</option>
                <option value="cotton">Cotton</option>
                <option value="sugarcane">Sugarcane</option>
                <option value="maize">Maize</option>
              </select>
            </div>

            {/* Drop Zone */}
            {!preview ? (
              <div
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                onClick={() => fileRef.current?.click()}
                className="border-2 border-dashed border-emerald-300 rounded-2xl p-10 text-center cursor-pointer hover:border-emerald-500 hover:bg-emerald-50 transition-all"
              >
                <Upload className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                <p className="text-gray-600 font-medium mb-1">Drag & drop or click to upload</p>
                <p className="text-gray-400 text-sm">Supports JPG, PNG, WEBP (max 10MB)</p>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files[0])} />
              </div>
            ) : (
              <div className="relative rounded-2xl overflow-hidden">
                <img src={preview} alt="Crop" className="w-full h-64 object-cover" />
                <button onClick={reset} className="absolute top-3 right-3 p-2 bg-white/90 rounded-full shadow-md hover:bg-white transition-colors">
                  <X className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            )}

            <button
              onClick={analyze}
              disabled={!preview || analyzing}
              className="mt-5 w-full py-3.5 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
            >
              {analyzing ? (
                <><div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Analyzing...</>
              ) : (
                <><ScanLine className="w-5 h-5" /> Analyze Crop</>
              )}
            </button>

            {/* Tips */}
            <div className="mt-4 bg-emerald-50 rounded-xl p-4 text-sm text-emerald-700">
              <p className="font-semibold mb-1">📸 Tips for better results:</p>
              <ul className="space-y-0.5 text-emerald-600">
                <li>• Take photo in good natural light</li>
                <li>• Focus on affected leaves/stems clearly</li>
                <li>• Include both healthy and diseased parts</li>
              </ul>
            </div>
          </div>

          {/* Results */}
          <div>
            {!result && !analyzing && (
              <div className="bg-white rounded-3xl shadow-lg border border-emerald-100 p-8 h-full flex flex-col items-center justify-center text-center">
                <Leaf className="w-16 h-16 text-emerald-200 mb-4" />
                <h3 className="text-xl font-bold text-gray-400 mb-2">Awaiting Analysis</h3>
                <p className="text-gray-400 text-sm">Upload a crop image and click "Analyze" to see results</p>
              </div>
            )}

            {analyzing && (
              <div className="bg-white rounded-3xl shadow-lg border border-emerald-100 p-8 h-full flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 border-4 border-emerald-100 border-t-emerald-500 rounded-full animate-spin mb-4" />
                <h3 className="text-xl font-bold text-gray-700 mb-2">Analyzing your crop...</h3>
                <p className="text-gray-400 text-sm">AI is examining disease patterns and nutrient levels</p>
              </div>
            )}

            {result && (
              <div className="space-y-4">
                {/* Status Card */}
                <div className={`rounded-3xl p-6 shadow-lg border ${result.color === "emerald" ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200"}`}>
                  <div className="flex items-center gap-3 mb-3">
                    {result.color === "emerald"
                      ? <CheckCircle className="w-8 h-8 text-emerald-500" />
                      : <AlertTriangle className="w-8 h-8 text-red-500" />}
                    <div>
                      <h3 className={`text-2xl font-bold ${result.color === "emerald" ? "text-emerald-700" : "text-red-700"}`}>{result.status}</h3>
                      <p className="text-sm text-gray-500">Confidence: <strong>{result.confidence}%</strong></p>
                    </div>
                  </div>
                  {result.disease && (
                    <div className="bg-white/70 rounded-xl p-3 mb-3">
                      <p className="text-sm font-semibold text-red-700 flex items-center gap-2"><Bug className="w-4 h-4" /> {result.disease}</p>
                      <p className="text-xs text-red-500 mt-1">Severity: <strong>{result.severity}</strong></p>
                    </div>
                  )}
                </div>

                {/* Nutrient Levels */}
                <div className="bg-white rounded-3xl shadow-lg border border-emerald-100 p-6">
                  <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><Droplets className="w-5 h-5 text-blue-500" /> Nutrient & Moisture Levels</h3>
                  <div className="space-y-3">
                    <NutrientBar label="Nitrogen (N)" value={result.nutrients.N} color="from-blue-400 to-blue-600" />
                    <NutrientBar label="Phosphorus (P)" value={result.nutrients.P} color="from-orange-400 to-orange-600" />
                    <NutrientBar label="Potassium (K)" value={result.nutrients.K} color="from-purple-400 to-purple-600" />
                    <NutrientBar label="Moisture" value={result.nutrients.moisture} color="from-cyan-400 to-cyan-600" />
                  </div>
                </div>

                {/* Recommendations */}
                <div className="bg-white rounded-3xl shadow-lg border border-emerald-100 p-6">
                  <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-emerald-600" /> Recommendations</h3>
                  <ul className="space-y-2">
                    {result.recommendations.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />{r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
