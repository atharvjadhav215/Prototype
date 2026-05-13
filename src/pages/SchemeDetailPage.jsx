import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Award, Users, Calendar, CheckCircle, ExternalLink, BookOpen } from "lucide-react";
import toast from "react-hot-toast";

const SCHEMES = {
  "1": { id:"1", name:"PM Kisan Samman Nidhi", type:"Central", ministry:"Ministry of Agriculture & Farmers Welfare", benefit:"₹6,000/year in 3 installments", deadline:"Ongoing", category:"Financial Aid", applicants:"11.8 Crore", description:"Direct income support of ₹6000 per year in three equal installments of ₹2000 each to all farmer families with cultivable land. The amount is transferred directly to the bank accounts of the beneficiaries.", eligibility:["Farmer families with cultivable land","Small & Marginal landholding farmers","Land holding details must be in government records","Must have Aadhaar-linked bank account"], documents:["Aadhaar Card","Land Records / Khasra","Bank Passbook","Mobile Number"], howToApply:["Visit nearest Common Service Centre (CSC) or pmkisan.gov.in","Submit application with required documents","Verify via OTP sent to Aadhaar-linked mobile","Track status on PM Kisan portal"], contact:"1800-115-526 (Toll Free)" },
  "2": { id:"2", name:"Pradhan Mantri Fasal Bima Yojana", type:"Central", ministry:"Ministry of Agriculture", benefit:"Upto 100% crop loss coverage", deadline:"31 Jul 2026", category:"Insurance", applicants:"5.5 Crore", description:"Comprehensive crop insurance scheme providing financial support to farmers in case of crop failure due to natural calamities, pests and diseases. Premium rates are very low — just 1.5% for Rabi crops, 2% for Kharif food crops, and 5% for horticulture crops.", eligibility:["All farmers — loanee & non-loanee","Farmers growing notified crops in notified areas","Must enrol before cut-off date"], documents:["Aadhaar Card","Bank Account Details","Land Records","Sowing Certificate"], howToApply:["Visit nearest bank, CSC, or insurance company","Fill PMFBY application form","Pay your share of premium","Get policy document"], contact:"1800-200-7710 (Toll Free)" },
  "3": { id:"3", name:"Kisan Credit Card", type:"Central", ministry:"Ministry of Finance / NABARD", benefit:"Low-interest credit upto ₹3 lakh @ 4% p.a.", deadline:"Ongoing", category:"Credit", applicants:"7 Crore", description:"Provides timely and adequate credit to farmers for their agricultural needs including cultivation, post-harvest expenses, maintenance, and allied activities. Interest subvention of 3% is provided for prompt repayment, bringing rate to 4% per annum.", eligibility:["All farmers — individual & joint cultivators","Self Help Groups","Tenant farmers, oral lessees"], documents:["Aadhaar / Voter ID","Land Records","Passport Photo","Bank Account Details"], howToApply:["Visit nearest bank branch","Fill KCC application form","Submit required documents","Get KCC within 15 working days"], contact:"NABARD Helpline: 1800-22-0020" },
  "4": { id:"4", name:"PM Krishi Sinchayee Yojana", type:"Central", ministry:"Ministry of Jal Shakti", benefit:"55% subsidy (70% for SC/ST) on micro-irrigation", deadline:"31 Mar 2027", category:"Irrigation", applicants:"60 Lakh", description:"Aims at increasing water use efficiency through micro-irrigation (drip and sprinkler). 'Har Khet Ko Paani' — every field gets water. 'More Crop Per Drop' — efficient water use for better yields.", eligibility:["All farmers with water source","Individual or group of farmers","Priority to SC/ST and small & marginal farmers"], documents:["Aadhaar Card","Land Records","Bank Account","Water Source proof"], howToApply:["Apply at District Agriculture Office","Get feasibility certificate","Installation by empanelled company","Subsidy directly credited to bank"], contact:"State Agriculture Dept or 1551" },
  "5": { id:"5", name:"Maharashtra Shetkari Sanman Yojana", type:"State", ministry:"Maharashtra Agriculture Dept", benefit:"₹12,000/year additional income", deadline:"Ongoing", category:"Financial Aid", applicants:"1.2 Crore", description:"State supplement to PM Kisan. Maharashtra government provides additional ₹12,000 per year to farmers who are already receiving PM Kisan benefits, making total income support ₹18,000 per year.", eligibility:["Maharashtra state farmers only","Must be PM Kisan beneficiary","Valid land records in Maharashtra"], documents:["PM Kisan registration number","Maharashtra resident proof","Bank Account","7/12 Extract"], howToApply:["Apply at MahaDBT portal (mahadbt.maharashtra.gov.in)","Link PM Kisan registration","Verify OTP","Receive benefit with PM Kisan installments"], contact:"MahaDBT Helpline: 1800-233-4444" },
  "6": { id:"6", name:"Soil Health Card Scheme", type:"Central", ministry:"Ministry of Agriculture", benefit:"Free soil testing & fertilizer recommendations", deadline:"Ongoing", category:"Technology", applicants:"23 Crore", description:"Issues soil health cards to farmers carrying crop-wise recommendations on nutrients and fertilizers required for their farms. Helps optimise fertilizer use, save costs, and improve soil health over time.", eligibility:["All farmers with agricultural land","Applicable once every 2 years"], documents:["Aadhaar Card","Land Records (7/12 extract)"], howToApply:["Contact nearest Krishi Vigyan Kendra (KVK) or Agriculture Department","Soil sample collected from your field","Testing done at soil testing lab","Card issued within 4-6 weeks"], contact:"State Agriculture Dept" },
  "7": { id:"7", name:"eNAM - National Agriculture Market", type:"Central", ministry:"Ministry of Agriculture", benefit:"Better price discovery, direct market access", deadline:"Ongoing", category:"Market", applicants:"1.8 Crore", description:"Pan-India electronic trading portal networking APMCs to create a unified national market. Farmers can sell produce at best prices from anywhere. Over 1000 APMCs connected across 18 states.", eligibility:["All farmers with produce to sell","Must be registered at local APMC","Access via mobile app or APMC centre"], documents:["Aadhaar Card","Bank Account","APMC registration"], howToApply:["Register at enam.gov.in or mobile app","Upload produce details","Buyers bid online","Payment within 3 days of delivery"], contact:"eNAM Helpline: 1800-270-0224" },
  "8": { id:"8", name:"Paramparagat Krishi Vikas Yojana", type:"Central", ministry:"Ministry of Agriculture", benefit:"₹50,000/hectare over 3 years", deadline:"30 Sep 2026", category:"Organic", applicants:"5 Lakh", description:"Supports cluster-based organic farming. Groups of 50 farmers with 50 acres total can apply. Covers conversion cost, certification, branding, packaging, and marketing support for organic produce.", eligibility:["50 farmers in a cluster mode","50+ acres of land","No chemical use for 3 years commitment","Valid farmer registration"], documents:["Aadhaar Cards of all farmers","Land Records","Bank Accounts","Group formation certificate"], howToApply:["Form a cluster of 50+ farmers","Contact District Agriculture Office","Submit cluster application","Get registration and funds in stages"], contact:"State Agriculture Dept or 011-23388453" },
};

export default function SchemeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const scheme = SCHEMES[id] || SCHEMES["1"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate("/gov-schemes")} className="flex items-center gap-2 text-blue-600 font-medium mb-6 hover:text-blue-700 transition-colors"><ArrowLeft className="w-4 h-4" /> Back to Schemes</button>

        <div className="bg-white rounded-3xl shadow-xl border border-blue-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white">
            <div className="flex items-center gap-2 mb-3">
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${scheme.type === "Central" ? "bg-white/20" : "bg-orange-400/40"}`}>{scheme.type} Scheme</span>
              <span className="text-xs bg-white/20 font-semibold px-3 py-1 rounded-full">{scheme.category}</span>
            </div>
            <h1 className="text-3xl font-bold mb-2">{scheme.name}</h1>
            <p className="text-blue-100 text-sm">{scheme.ministry}</p>
            <div className="flex flex-wrap gap-6 mt-5">
              <div className="flex items-center gap-2"><Award className="w-5 h-5 text-yellow-300" /><div><p className="text-xs text-blue-200">Benefit</p><p className="font-bold">{scheme.benefit}</p></div></div>
              <div className="flex items-center gap-2"><Users className="w-5 h-5 text-green-300" /><div><p className="text-xs text-blue-200">Beneficiaries</p><p className="font-bold">{scheme.applicants}</p></div></div>
              <div className="flex items-center gap-2"><Calendar className="w-5 h-5 text-orange-300" /><div><p className="text-xs text-blue-200">Deadline</p><p className="font-bold">{scheme.deadline}</p></div></div>
            </div>
          </div>

          <div className="p-8 space-y-8">
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2"><BookOpen className="w-5 h-5 text-blue-600" /> About the Scheme</h2>
              <p className="text-gray-600 leading-relaxed">{scheme.description}</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-3">✅ Eligibility Criteria</h2>
              <ul className="space-y-2">
                {scheme.eligibility.map((e, i) => <li key={i} className="flex items-start gap-2 text-gray-700"><CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />{e}</li>)}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-3">📄 Required Documents</h2>
              <div className="grid grid-cols-2 gap-3">
                {scheme.documents.map((d, i) => <div key={i} className="flex items-center gap-2 bg-blue-50 rounded-xl px-4 py-3"><span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">{i+1}</span><span className="text-sm text-gray-700 font-medium">{d}</span></div>)}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-3">🚀 How to Apply</h2>
              <ol className="space-y-3">
                {scheme.howToApply.map((step, i) => <li key={i} className="flex items-start gap-3"><span className="w-7 h-7 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">{i+1}</span><span className="text-gray-700 pt-0.5">{step}</span></li>)}
              </ol>
            </div>

            <div className="bg-blue-50 rounded-2xl p-5">
              <p className="text-sm font-semibold text-gray-700 mb-1">📞 Helpline: <span className="text-blue-700">{scheme.contact}</span></p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => toast.success("Opening application portal...")} className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold rounded-2xl shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2">
                <ExternalLink className="w-5 h-5" /> Apply Now
              </button>
              <button onClick={() => toast.success("Scheme saved to your profile!")} className="flex-1 py-4 bg-white text-blue-600 font-bold rounded-2xl border-2 border-blue-200 hover:bg-blue-50 transition-all">
                ⭐ Save Scheme
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
