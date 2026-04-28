import { useState } from 'react'
// import axios from 'axios'
import api from '../api'
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'

const ALL_REGIONS = [
  { id: 'DELHI', label: 'Delhi (Total)',   color: '#2563eb' },
  { id: 'BRPL',  label: 'South & West',   color: '#7c3aed' },
  { id: 'BYPL',  label: 'East Delhi',     color: '#0891b2' },
  { id: 'NDPL',  label: 'North Delhi',    color: '#059669' },
  { id: 'NDMC',  label: 'New Delhi Area', color: '#d97706' },
  { id: 'MES',   label: 'Cantonment',     color: '#db2777' },
]

const WEATHER_FIELDS = [
  { key: 'temp',          label: 'Temperature',  unit: '°C',  icon: '🌡️' },
  { key: 'feels_like',    label: 'Feels Like',   unit: '°C',  icon: '🤔' },
  { key: 'humidity',      label: 'Humidity',     unit: '%',   icon: '💧' },
  { key: 'wind_speed',    label: 'Wind Speed',   unit: 'm/s', icon: '💨' },
  { key: 'precipitation', label: 'Precipitation',unit: 'mm',  icon: '🌧️' },
  { key: 'cloud_cover',   label: 'Cloud Cover',  unit: '%',   icon: '☁️' },
]

function formatHour(h) {
  if (h === 0)  return '12 AM'
  if (h < 12)   return `${h} AM`
  if (h === 12) return '12 PM'
  return `${h - 12} PM`
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-100 p-3 text-xs min-w-[140px]">
      <div className="font-semibold text-slate-700 mb-2">{formatHour(Number(label))}</div>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center justify-between gap-3 mb-0.5">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: p.color }} />
            <span className="text-slate-500">{p.name}</span>
          </span>
          <span className="font-bold text-slate-800">{Number(p.value).toFixed(1)}</span>
        </div>
      ))}
    </div>
  )
}

function WeatherCard({ hour, wx }) {
  return (
    <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
      <div className="text-xs font-bold text-slate-500 mb-2">{formatHour(hour)}</div>
      <div className="text-lg font-extrabold text-primary-700">{wx.temp}°C</div>
      <div className="text-[10px] text-slate-400">feels {wx.feels_like}°C</div>
      <div className="mt-1.5 flex justify-center gap-2 text-[10px] text-slate-500 flex-wrap">
        <span>💧{wx.humidity}%</span>
        <span>💨{wx.wind_speed}m/s</span>
      </div>
      {wx.cloud_cover > 0 && <div className="text-[10px] text-slate-400 mt-0.5">☁️{wx.cloud_cover}%</div>}
    </div>
  )
}

export default function Prediction() {
  const today = new Date().toISOString().split('T')[0]
  const [date, setDate] = useState(today)
  const [selectedRegions, setSelectedRegions] = useState(['DELHI'])
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState({})   // { DELHI: {...}, BRPL: {...} }
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('demand')
  const [weatherRegion, setWeatherRegion] = useState('DELHI')

  function toggleRegion(id) {
    setSelectedRegions(prev =>
      prev.includes(id)
        ? prev.length > 1 ? prev.filter(r => r !== id) : prev   // keep at least 1
        : [...prev, id]
    )
  }

  function selectAll() { setSelectedRegions(ALL_REGIONS.map(r => r.id)) }
  function clearAll()  { setSelectedRegions(['DELHI']) }

  async function handlePredict() {
    setLoading(true)
    setError('')
    setResults({})
    try {
      const promises = selectedRegions.map(r =>
        axios.post('/api/predict', { date, region: r }).then(res => ({ region: r, data: res.data }))
      )
      const all = await Promise.all(promises)
      const map = {}
      all.forEach(({ region, data }) => { map[region] = data })
      setResults(map)
      setWeatherRegion(selectedRegions[0])
    } catch (e) {
      setError(e.response?.data?.error || 'Failed to fetch prediction. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  const hasResults = Object.keys(results).length > 0

  // Build combined demand chart data (all selected regions on same chart)
  const demandChartData = hasResults
    ? Array.from({ length: 24 }, (_, h) => {
        const row = { hour: h }
        selectedRegions.forEach(r => {
          if (results[r]) row[r] = results[r].predictions[h]
        })
        return row
      })
    : []

  // Weather chart for selected weatherRegion
  const weatherResult = results[weatherRegion]
  const weatherChartData = weatherResult
    ? weatherResult.hours.map((h, i) => ({
        hour: h,
        Temperature: weatherResult.weather[i]?.temp,
        'Feels Like': weatherResult.weather[i]?.feels_like,
        Humidity: weatherResult.weather[i]?.humidity,
        'Wind Speed': weatherResult.weather[i]?.wind_speed,
        'Cloud Cover': weatherResult.weather[i]?.cloud_cover,
        Precipitation: weatherResult.weather[i]?.precipitation,
      }))
    : []

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 page-enter">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-800 mb-1">Demand Prediction</h1>
        <p className="text-slate-500">Select a date and one or more regions to generate hourly demand forecasts.</p>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-8">
        <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6 items-start sm:items-end">
          {/* Date */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Date</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="border border-slate-200 rounded-xl px-4 py-2.5 text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
            />
          </div>

          {/* Region selector */}
          <div className="flex-1 min-w-[300px]">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                Regions ({selectedRegions.length} selected)
              </label>
              <div className="flex gap-2">
                <button onClick={selectAll} className="text-xs text-primary-600 hover:underline font-medium">Select All</button>
                <span className="text-slate-300">|</span>
                <button onClick={clearAll} className="text-xs text-slate-400 hover:underline font-medium">Reset</button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {ALL_REGIONS.map(r => {
                const active = selectedRegions.includes(r.id)
                return (
                  <button
                    key={r.id}
                    onClick={() => toggleRegion(r.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${
                      active
                        ? 'border-transparent text-white shadow-md'
                        : 'border-slate-200 text-slate-600 hover:border-slate-300 bg-white'
                    }`}
                    style={active ? { background: r.color, borderColor: r.color } : {}}
                  >
                    <span className="w-2 h-2 rounded-full" style={{ background: active ? 'white' : r.color }} />
                    {r.id}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Run */}
          <button
            onClick={handlePredict}
            disabled={loading || selectedRegions.length === 0}
            className="btn-primary flex items-center gap-2 py-3 px-8 justify-center"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" strokeOpacity="0.3"/>
                  <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round"/>
                </svg>
                Running…
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                Run Prediction
              </>
            )}
          </button>
        </div>
        <p className="text-xs text-slate-400 mt-4 flex items-center gap-1.5">
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
          Weather fetched for Delhi (28.61°N, 77.21°E) · {new Date(date + 'T12:00:00') < new Date() ? 'Archive API (past date)' : 'Forecast API (future date)'}
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6 text-red-700 text-sm flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current flex-shrink-0"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
          {error}
        </div>
      )}

      {/* Results */}
      {hasResults && (
        <div>
          {/* Summary — one compact row per region, all stats inline */}
          <div className="flex flex-col gap-3 mb-8">
            {selectedRegions.map(r => {
              const d = results[r]
              if (!d) return null
              const regionMeta = ALL_REGIONS.find(x => x.id === r)
              const minDemand = Math.min(...d.predictions)
              const stats = [
                { label: 'Peak Demand', value: d.summary.peak_demand_mw.toLocaleString('en-IN', { maximumFractionDigits: 1 }), unit: 'MW', sub: `at ${formatHour(d.summary.peak_hour)}`, color: 'text-red-600' },
                { label: 'Peak Hour',   value: formatHour(d.summary.peak_hour), unit: '',    sub: 'highest demand', color: 'text-amber-600' },
                { label: 'Avg Demand',  value: d.summary.avg_demand_mw.toLocaleString('en-IN', { maximumFractionDigits: 1 }), unit: 'MW', sub: '24-hr average', color: 'text-primary-700' },
                { label: 'Min Demand',  value: minDemand.toLocaleString('en-IN', { maximumFractionDigits: 1 }), unit: 'MW', sub: 'overnight low', color: 'text-green-600' },
                { label: 'Daily Energy',value: (d.summary.total_demand_mwh / 1000).toFixed(2), unit: 'GWh', sub: 'total consumption', color: 'text-slate-700' },
              ]
              return (
                <div key={r} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                  {/* Region header strip */}
                  <div className="flex items-center gap-2 px-5 py-2.5 border-b border-slate-100" style={{ borderLeftWidth: 4, borderLeftColor: regionMeta.color }}>
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: regionMeta.color }} />
                    <span className="font-extrabold text-slate-800 text-sm">{r}</span>
                    <span className="text-slate-400 text-xs">— {regionMeta.label}</span>
                  </div>
                  {/* Stats row */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 divide-x-0 sm:divide-x divide-slate-100">
                    {stats.map(s => (
                      <div key={s.label} className="px-4 py-3">
                        <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wide mb-0.5">{s.label}</div>
                        <div className={`text-base font-extrabold ${s.color} leading-tight`}>
                          {s.value}{s.unit && <span className="text-xs font-medium text-slate-400 ml-0.5">{s.unit}</span>}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{s.sub}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Chart tabs */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
            <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4 flex-wrap">
              {[
                { id: 'demand',  label: '📈 Demand Curve' },
                { id: 'weather', label: '🌡️ Weather Data' },
                { id: 'bars',    label: '📊 Hourly Bars' },
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                    activeTab === t.id
                      ? 'bg-primary-600 text-white shadow-sm'
                      : 'text-slate-500 hover:text-primary-600 hover:bg-primary-50'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* DEMAND CURVE — all selected regions overlaid */}
            {activeTab === 'demand' && (
              <div>
                <p className="text-xs text-slate-400 mb-4">24-hour demand (MW) — all selected regions on one chart</p>
                <ResponsiveContainer width="100%" height={340}>
                  <LineChart data={demandChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="hour" tickFormatter={formatHour} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} width={65} tickFormatter={v => v.toLocaleString()} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    {selectedRegions.map(r => {
                      const meta = ALL_REGIONS.find(x => x.id === r)
                      return (
                        <Line
                          key={r}
                          type="monotone"
                          dataKey={r}
                          name={r}
                          stroke={meta.color}
                          strokeWidth={2.5}
                          dot={false}
                          activeDot={{ r: 5 }}
                        />
                      )
                    })}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* WEATHER DATA */}
            {activeTab === 'weather' && (
              <div>
                {/* Region selector for weather */}
                {selectedRegions.length > 1 && (
                  <div className="flex items-center gap-2 mb-4 flex-wrap">
                    <span className="text-xs text-slate-500 font-semibold">Weather for:</span>
                    {selectedRegions.map(r => (
                      <button
                        key={r}
                        onClick={() => setWeatherRegion(r)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                          weatherRegion === r ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                )}

                {/* Preprocessed weather summary cards */}
                {weatherResult && (
                  <div className="mb-6">
                    <p className="text-xs text-slate-400 mb-3 font-semibold uppercase tracking-wide">Preprocessed Weather Summary · {weatherRegion}</p>
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-5">
                      {WEATHER_FIELDS.map(f => {
                        const vals = weatherResult.weather.map(w => w[f.key]).filter(v => v != null)
                        const avg = vals.length ? (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1) : '—'
                        const min = vals.length ? Math.min(...vals).toFixed(1) : '—'
                        const max = vals.length ? Math.max(...vals).toFixed(1) : '—'
                        return (
                          <div key={f.key} className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                            <div className="text-lg mb-1">{f.icon}</div>
                            <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wide">{f.label}</div>
                            <div className="text-base font-extrabold text-slate-700">{avg}<span className="text-xs font-normal text-slate-400 ml-0.5">{f.unit}</span></div>
                            <div className="text-[10px] text-slate-400">{min}–{max} {f.unit}</div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}

                {/* Weather charts */}
                <div className="space-y-6">
                  <div>
                    <p className="text-xs text-slate-400 mb-3">Temperature profile (°C)</p>
                    <ResponsiveContainer width="100%" height={220}>
                      <AreaChart data={weatherChartData}>
                        <defs>
                          <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15}/>
                            <stop offset="95%" stopColor="#ef4444" stopOpacity={0.01}/>
                          </linearGradient>
                          <linearGradient id="feelGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f97316" stopOpacity={0.12}/>
                            <stop offset="95%" stopColor="#f97316" stopOpacity={0.01}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="hour" tickFormatter={formatHour} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} width={35} />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        <Area type="monotone" dataKey="Temperature" stroke="#ef4444" strokeWidth={2} fill="url(#tempGrad)" dot={false} />
                        <Area type="monotone" dataKey="Feels Like" stroke="#f97316" strokeWidth={2} strokeDasharray="4 2" fill="url(#feelGrad)" dot={false} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-3">Humidity · Wind Speed · Cloud Cover</p>
                    <ResponsiveContainer width="100%" height={200}>
                      <LineChart data={weatherChartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="hour" tickFormatter={formatHour} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} width={35} />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        <Line type="monotone" dataKey="Humidity" stroke="#0891b2" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="Wind Speed" stroke="#059669" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="Cloud Cover" stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="4 2" dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}

            {/* HOURLY BARS */}
            {activeTab === 'bars' && (
              <div>
                <p className="text-xs text-slate-400 mb-4">Hourly demand bars per region</p>
                {selectedRegions.map(r => {
                  const d = results[r]
                  if (!d) return null
                  const meta = ALL_REGIONS.find(x => x.id === r)
                  const barData = d.hours.map((h, i) => ({ hour: h, Demand: d.predictions[i] }))
                  return (
                    <div key={r} className="mb-6">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-3 h-3 rounded-full" style={{ background: meta.color }} />
                        <span className="text-sm font-bold text-slate-700">{r} — {meta.label}</span>
                      </div>
                      <ResponsiveContainer width="100%" height={180}>
                        <BarChart data={barData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                          <XAxis dataKey="hour" tickFormatter={formatHour} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                          <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} width={60} tickFormatter={v => v.toLocaleString()} />
                          <Tooltip content={<CustomTooltip />} />
                          <Bar dataKey="Demand" radius={[3, 3, 0, 0]} fill={meta.color} fillOpacity={0.85} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Hourly table — per region tabs */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3 flex-wrap">
              <h3 className="font-bold text-slate-700 mr-2">Hourly Breakdown</h3>
              {selectedRegions.map(r => {
                const meta = ALL_REGIONS.find(x => x.id === r)
                return (
                  <button
                    key={r}
                    onClick={() => setWeatherRegion(r)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all ${
                      weatherRegion === r
                        ? 'text-white border-transparent'
                        : 'bg-white border-slate-200 text-slate-600'
                    }`}
                    style={weatherRegion === r ? { background: meta.color } : {}}
                  >
                    {r}
                  </button>
                )
              })}
            </div>
            {weatherResult && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                      <th className="px-4 py-3 text-left">Hour</th>
                      <th className="px-4 py-3 text-right">Demand (MW)</th>
                      <th className="px-4 py-3 text-right">Temp (°C)</th>
                      <th className="px-4 py-3 text-right">Feels (°C)</th>
                      <th className="px-4 py-3 text-right">Humidity %</th>
                      <th className="px-4 py-3 text-right">Wind m/s</th>
                      <th className="px-4 py-3 text-right">Precip mm</th>
                      <th className="px-4 py-3 text-right">Cloud %</th>
                    </tr>
                  </thead>
                  <tbody>
                    {weatherResult.hours.map((h, i) => {
                      const isPeak = h === weatherResult.summary.peak_hour
                      const wx = weatherResult.weather[i] || {}
                      return (
                        <tr key={h} className={`border-b border-slate-50 transition-colors ${isPeak ? 'bg-blue-50' : 'hover:bg-slate-50'}`}>
                          <td className="px-4 py-2.5 font-medium text-slate-700">
                            <span className="flex items-center gap-2">
                              {formatHour(h)}
                              {isPeak && <span className="bg-red-100 text-red-600 text-[10px] font-bold px-1.5 py-0.5 rounded">PEAK</span>}
                            </span>
                          </td>
                          <td className={`px-4 py-2.5 text-right font-mono font-bold ${isPeak ? 'text-red-600' : 'text-primary-700'}`}>
                            {weatherResult.predictions[i].toLocaleString('en-IN', { maximumFractionDigits: 1 })}
                          </td>
                          <td className="px-4 py-2.5 text-right text-slate-600 font-mono">{wx.temp ?? '—'}</td>
                          <td className="px-4 py-2.5 text-right text-slate-600 font-mono">{wx.feels_like ?? '—'}</td>
                          <td className="px-4 py-2.5 text-right text-slate-600 font-mono">{wx.humidity ?? '—'}</td>
                          <td className="px-4 py-2.5 text-right text-slate-600 font-mono">{wx.wind_speed ?? '—'}</td>
                          <td className="px-4 py-2.5 text-right text-slate-600 font-mono">{wx.precipitation ?? '—'}</td>
                          <td className="px-4 py-2.5 text-right text-slate-600 font-mono">{wx.cloud_cover ?? '—'}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Empty state */}
      {!hasResults && !loading && !error && (
        <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-primary-50 flex items-center justify-center mx-auto mb-4">
            <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current text-primary-400"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </div>
          <h3 className="font-bold text-slate-600 text-lg mb-1">No Prediction Yet</h3>
          <p className="text-slate-400 text-sm">Select a date, choose one or more regions, then click <strong>Run Prediction</strong>.</p>
        </div>
      )}
    </div>
  )
}
