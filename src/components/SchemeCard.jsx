import { useNavigate } from "react-router-dom";
import { Award, Users, Calendar, ChevronRight } from "lucide-react";

export default function SchemeCard({ scheme }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/gov-schemes/${scheme.id}`)}
      className="bg-white rounded-2xl shadow-lg border border-blue-50 hover:shadow-xl hover:border-blue-200 transition-all cursor-pointer p-6 group"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${scheme.type === "Central" ? "bg-blue-100 text-blue-700" : "bg-orange-100 text-orange-700"}`}>
              {scheme.type}
            </span>
            <span className="text-xs bg-emerald-100 text-emerald-700 font-semibold px-2.5 py-1 rounded-full">
              {scheme.category}
            </span>
          </div>
          <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-700 transition-colors mb-1">
            {scheme.name}
          </h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{scheme.description}</p>
          <div className="flex flex-wrap gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-emerald-500" />
              Benefit: <strong className="text-gray-700 ml-1">{scheme.benefit}</strong>
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-blue-500" />
              {scheme.applicants} beneficiaries
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-orange-500" />
              Deadline: <strong className="text-gray-700 ml-1">{scheme.deadline}</strong>
            </span>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-blue-500 transition-colors flex-shrink-0 mt-2" />
      </div>
    </div>
  );
}
