import { useState } from "react";
import { Filter, ChevronDown, X } from "lucide-react";

export default function FilterSidebar({ filters = {}, selectedFilters = {}, onFilterChange, onResetFilters }) {
  const [expanded, setExpanded] = useState({});

  const toggle = (key) => setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleCheck = (key, value) => {
    const current = selectedFilters[key] || [];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onFilterChange({ ...selectedFilters, [key]: updated.length ? updated : undefined });
  };

  const filterKeys = Object.keys(filters);
  const activeCount = Object.values(selectedFilters).flat().filter(Boolean).length;

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-800 flex items-center gap-2">
          <Filter className="w-4 h-4 text-emerald-600" /> Filters
          {activeCount > 0 && (
            <span className="bg-emerald-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </h3>
        {activeCount > 0 && (
          <button onClick={onResetFilters} className="text-xs text-red-500 hover:text-red-700 font-semibold flex items-center gap-1">
            <X className="w-3 h-3" /> Clear All
          </button>
        )}
      </div>

      {filterKeys.length === 0 ? (
        <div className="space-y-4">
          {["Category", "Type", "Benefit"].map((label) => (
            <div key={label} className="border-t border-gray-100 pt-3">
              <button onClick={() => toggle(label)} className="w-full flex items-center justify-between text-sm font-semibold text-gray-700 mb-2">
                {label} <ChevronDown className={`w-4 h-4 transition-transform ${expanded[label] ? "rotate-180" : ""}`} />
              </button>
              {expanded[label] && (
                <div className="space-y-1 text-sm text-gray-500 pl-1">
                  <p className="text-xs text-gray-400 italic">No options available</p>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filterKeys.map((key) => (
            <div key={key} className="border-t border-gray-100 pt-3">
              <button onClick={() => toggle(key)} className="w-full flex items-center justify-between text-sm font-semibold text-gray-700 mb-2">
                {key} <ChevronDown className={`w-4 h-4 transition-transform ${expanded[key] ? "rotate-180" : ""}`} />
              </button>
              {expanded[key] && (
                <div className="space-y-1">
                  {(filters[key] || []).map((value) => (
                    <label key={value} className="flex items-center gap-2 cursor-pointer p-1.5 rounded-lg hover:bg-emerald-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={(selectedFilters[key] || []).includes(value)}
                        onChange={() => handleCheck(key, value)}
                        className="accent-emerald-600"
                      />
                      <span className="text-sm text-gray-700">{value}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
