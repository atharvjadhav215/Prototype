import { useState } from "react";
import { Cloud, Sun, Droplets, Wind, Thermometer, AlertTriangle, MapPin, RefreshCw } from "lucide-react";

const WEATHER_DATA = {
  current: { temp: 32, feelsLike: 35, humidity: 68, windSpeed: 14, condition: "Partly Cloudy", icon: "⛅", location: "Pune, Maharashtra", lastUpdated: "12 May 2026, 7:30 PM" },
  forecast: [
    { day: "Today", high: 34, low: 24, icon: "⛅", rain: "20%", condition: "Partly Cloudy" },
    { day: "Tomorrow", high: 30, low: 22, icon: "🌧️", rain: "75%", condition: "Heavy Rain" },
    { day: "Wednesday", high: 28, low: 21, icon: "🌦️", rain: "45%", condition: "Light Rain" },
    { day: "Thursday", high: 33, low: 23, icon: "☀️", rain: "5%", condition: "Sunny" },
    { day: "Friday", high: 35, low: 25, icon: "🌤️", rain: "15%", condition: "Mostly Sunny" },
    { day: "Saturday", high: 31, low: 22, icon: "🌧️", rain: "80%", condition: "Rain" },
    { day: "Sunday", high: 29, low: 21, icon: "🌦️", rain: "55%", condition: "Showers" },
  ],
  alerts: [
    { type: "warning", title: "Heavy Rain Alert", message: "Heavy rainfall expected tomorrow (60-80mm). Avoid spraying pesticides. Secure stored produce.", icon: "🌧️" },
    { type: "advisory", title: "Crop Advisory", message: "Good time to apply basal fertilizers before rain — nutrients will be absorbed well.", icon: "🌾" },
    { type: "info", title: "Temperature Rise", message: "Temperatures expected to rise 3-4°C this weekend. Increase irrigation frequency for vegetables.", icon: "🌡️" },
  ],
  monthlyRainfall: [
    { month: "Jan", rain: 8 }, { month: "Feb", rain: 5 }, { month: "Mar", rain: 12 },
    { month: "Apr", rain: 18 }, { month: "May", rain: 45 }, { month: "Jun", rain: 120 },
    { month: "Jul", rain: 180 }, { month: "Aug", rain: 165 }, { month: "Sep", rain: 95 },
    { month: "Oct", rain: 40 }, { month: "Nov", rain: 20 }, { month: "Dec", rain: 10 },
  ],
};

export default function ClimateChangePage() {
  const [activeTab, setActiveTab] = useState("forecast");
  const { current, forecast, alerts, monthlyRainfall } = WEATHER_DATA;
  const maxRain = Math.max(...monthlyRainfall.map((m) => m.rain));

  return (
    <div className=" bg-gradient-to-br from-sky-50 via-blue-50 to-white px-4 py-8">
      <div className="max-w-6xl mx-auto">


        {/* Current Weather */}
        <div className="bg-gradient-to-br from-sky-500 to-blue-700 rounded-3xl p-8 text-white mb-6 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="text-8xl mb-3">{current.icon}</div>
              <div className="text-7xl font-extrabold mb-1">{current.temp}°C</div>
              <div className="text-sky-200 text-lg">{current.condition}</div>
              <div className="text-sky-300 text-sm mt-1">Feels like {current.feelsLike}°C</div>
            </div>
            <div className="grid grid-cols-2 gap-4 content-center">
              {[
                { icon: Droplets, label: "Humidity", value: `${current.humidity}%` },
                { icon: Wind, label: "Wind Speed", value: `${current.windSpeed} km/h` },
                { icon: Thermometer, label: "Feels Like", value: `${current.feelsLike}°C` },
                { icon: Sun, label: "UV Index", value: "7 (High)" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-white/15 backdrop-blur rounded-2xl p-4">
                  <Icon className="w-6 h-6 text-sky-200 mb-1" />
                  <p className="text-sky-200 text-xs">{label}</p>
                  <p className="text-white font-bold text-lg">{value}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="text-sky-300 text-xs mt-4">Last updated: {current.lastUpdated}</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {["forecast", "alerts", "rainfall"].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all capitalize ${activeTab === tab ? "bg-sky-600 text-white shadow" : "bg-white text-gray-600 border border-sky-100 hover:bg-sky-50"}`}>{tab === "rainfall" ? "Monthly Rainfall" : tab.charAt(0).toUpperCase() + tab.slice(1)}</button>
          ))}
        </div>

        {/* 7-Day Forecast */}
        {activeTab === "forecast" && (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {forecast.map((day, i) => (
              <div key={i} className={`bg-white rounded-2xl p-4 text-center shadow-lg border ${i === 0 ? "border-sky-300 ring-2 ring-sky-200" : "border-gray-100"} hover:shadow-xl transition-shadow`}>
                <p className="font-bold text-gray-700 text-sm mb-2">{day.day}</p>
                <div className="text-4xl mb-2">{day.icon}</div>
                <p className="text-xs text-gray-500 mb-2">{day.condition}</p>
                <p className="font-bold text-gray-800">{day.high}°</p>
                <p className="text-gray-400 text-xs">{day.low}°</p>
                <div className="mt-2 flex items-center justify-center gap-1">
                  <Droplets className="w-3 h-3 text-blue-400" />
                  <span className="text-xs text-blue-600 font-medium">{day.rain}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Alerts */}
        {activeTab === "alerts" && (
          <div className="space-y-4">
            {alerts.map((alert, i) => (
              <div key={i} className={`rounded-2xl p-5 border-l-4 flex items-start gap-4 shadow-lg ${alert.type === "warning" ? "bg-orange-50 border-orange-500" : alert.type === "advisory" ? "bg-emerald-50 border-emerald-500" : "bg-blue-50 border-blue-500"}`}>
                <span className="text-3xl">{alert.icon}</span>
                <div>
                  <h3 className={`font-bold text-lg ${alert.type === "warning" ? "text-orange-800" : alert.type === "advisory" ? "text-emerald-800" : "text-blue-800"}`}>{alert.title}</h3>
                  <p className="text-gray-700 mt-1">{alert.message}</p>
                </div>
              </div>
            ))}
            <div className="bg-sky-50 rounded-2xl p-5 border border-sky-200">
              <h3 className="font-bold text-sky-800 mb-2">🌾 Farming Advisory for This Week</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• <strong>Avoid sowing</strong> in the next 2 days due to heavy rain forecast</li>
                <li>• <strong>Apply fertilizers</strong> today before rain for best absorption</li>
                <li>• <strong>Harvest ripe produce</strong> before tomorrow's heavy rain</li>
                <li>• <strong>Check field drainage</strong> to prevent waterlogging damage</li>
              </ul>
            </div>
          </div>
        )}

        {/* Monthly Rainfall Chart */}
        {activeTab === "rainfall" && (
          <div className="bg-white rounded-2xl shadow-lg border border-sky-100 p-6">
            <h3 className="font-bold text-gray-800 mb-6 text-lg">Monthly Rainfall Distribution (mm) — Pune 2026</h3>
            <div className="flex items-end gap-3 h-48">
              {monthlyRainfall.map(({ month, rain }) => (
                <div key={month} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-xs font-bold text-sky-600">{rain}</span>
                  <div className="w-full bg-gradient-to-t from-sky-500 to-blue-400 rounded-t-lg transition-all hover:from-sky-400" style={{ height: `${(rain / maxRain) * 160}px` }} />
                  <span className="text-xs text-gray-500 font-medium">{month}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-4 bg-sky-50 rounded-xl text-sm text-sky-700">
              <strong>Annual Prediction:</strong> 718mm total rainfall expected. June–September is peak monsoon. Kharif crops will have good moisture availability.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
