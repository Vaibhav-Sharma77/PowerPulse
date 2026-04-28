import { useNavigate } from 'react-router-dom'

const REGIONS_DATA = [
  {
    id: 'DELHI',
    fullName: 'Delhi (Aggregated Grid)',
    color: '#2563eb',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    discom: 'Delhi Transco Limited (DTL)',
    area: '1,484 km²',
    population: '~3.3 Crore',
    peakDemand: '~6,000–7,000 MW (Summer)',
    annualEnergy: '~30,000 MU/year',
    icon: '🏙️',
    description: 'The aggregated demand of the entire Delhi grid — sum of all distribution zones. Delhi is one of India\'s largest power-consuming states with extreme seasonal variation. Summer peak demand can exceed 7,000 MW due to widespread AC usage, while winter demand drops significantly.',
    keyFeatures: [
      'Highest demand in May–June due to extreme heat (45°C+)',
      'Bimodal daily peak: morning (10–12h) and evening (20–22h)',
      'Holiday demand drops ~12% vs weekday average',
      'Strong temperature correlation (r ≈ 0.7)',
    ],
    modelAcc: '91.3%',
  },
  {
    id: 'BRPL',
    fullName: 'BSES Rajdhani Power Limited',
    color: '#7c3aed',
    bg: 'bg-violet-50',
    border: 'border-violet-200',
    discom: 'BSES Rajdhani Power Limited',
    area: 'South & West Delhi',
    population: '~1 Crore',
    peakDemand: '~1,800–2,000 MW',
    annualEnergy: '~8,000 MU/year',
    icon: '🏘️',
    description: 'BRPL serves South and West Delhi — one of the two BSES zones. It covers areas like Dwarka, Janakpuri, Vasant Kunj, Saket, Lajpat Nagar. Mix of residential colonies, commercial hubs, and industrial areas leads to complex demand patterns.',
    keyFeatures: [
      'Large residential load from South Delhi colonies',
      'Commercial hubs (Saket, Lajpat Nagar) drive daytime peaks',
      'Dwarka sector contributes significant AC load in summer',
      'Model accuracy: 90.4% on 2026 test data',
    ],
    modelAcc: '90.4%',
  },
  {
    id: 'BYPL',
    fullName: 'BSES Yamuna Power Limited',
    color: '#0891b2',
    bg: 'bg-cyan-50',
    border: 'border-cyan-200',
    discom: 'BSES Yamuna Power Limited',
    area: 'East Delhi',
    population: '~60 Lakh',
    peakDemand: '~800–1,000 MW',
    annualEnergy: '~4,000 MU/year',
    icon: '🏗️',
    description: 'BYPL covers East Delhi — Shahdara, Mayur Vihar, Preet Vihar, Geeta Colony, Yamuna Vihar. Primarily dense residential areas with a large lower-middle-income population. Smaller overall demand than BRPL but high residential concentration.',
    keyFeatures: [
      'Dense residential load — relatively flat daily profile',
      'Lower per-capita consumption vs South Delhi',
      'Significant monsoon AC load in Jul–Sep',
      'Highest ensemble accuracy among all zones: 91.6%',
    ],
    modelAcc: '91.6%',
  },
  {
    id: 'NDPL',
    fullName: 'Tata Power Delhi Distribution Ltd',
    color: '#059669',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    discom: 'Tata Power DDL',
    area: 'North & North-West Delhi',
    population: '~70 Lakh',
    peakDemand: '~1,200–1,400 MW',
    annualEnergy: '~6,000 MU/year',
    icon: '🏭',
    description: 'NDPL (now Tata Power DDL) serves North and North-West Delhi — Rohini, Pitampura, Shalimar Bagh, Civil Lines, Model Town. Mix of residential, commercial, and some industrial load. Tata Power has invested heavily in smart grid infrastructure here.',
    keyFeatures: [
      'Large Rohini and Pitampura residential sectors',
      'Civil Lines area — older colonial bungalows with lower density',
      'Smart metering deployed across most feeders',
      'Reliable ensemble accuracy of 90.7%',
    ],
    modelAcc: '90.7%',
  },
  {
    id: 'NDMC',
    fullName: 'New Delhi Municipal Council',
    color: '#d97706',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    discom: 'New Delhi Municipal Council (NDMC)',
    area: '42.7 km² (Lutyens\' Delhi)',
    population: '~3 Lakh',
    peakDemand: '~350–450 MW',
    annualEnergy: '~1,800 MU/year',
    icon: '🏛️',
    description: "NDMC covers the prestigious Lutyens' Delhi zone — Parliament, Rashtrapati Bhavan, India Gate, Connaught Place, Khan Market, and diplomatic enclaves. Despite small area, demand is significant due to government offices, embassies, and premium commercial spaces. Demand patterns differ significantly — heavy daytime government office load.",
    keyFeatures: [
      "Lutyens' zone — government buildings, embassies, CP",
      'Office-hours dominated demand profile (unlike other zones)',
      'Holiday effect strongest here — government shutdowns',
      'NDMC has highest MAPE (15.5%) — unique demand patterns',
    ],
    modelAcc: '84.5%',
  },
  {
    id: 'MES',
    fullName: 'Military Engineer Services',
    color: '#db2777',
    bg: 'bg-pink-50',
    border: 'border-pink-200',
    discom: 'Military Engineer Services (MES)',
    area: 'Cantonment Areas',
    population: '~1 Lakh (defence personnel)',
    peakDemand: '~30–40 MW',
    annualEnergy: '~150 MU/year',
    icon: '🏰',
    description: 'MES serves Delhi cantonment areas — primarily defence establishments, barracks, and military housing. By far the smallest zone by absolute demand. Highly controlled environment with predictable patterns — strict duty hours, standardized facilities. Despite smallest scale, model achieves 90.6% accuracy.',
    keyFeatures: [
      'Smallest demand zone — ~2–4 MW per hour',
      'Highly predictable patterns — disciplined usage',
      'Minimal holiday effect — continuous military operations',
      'CatBoost individual model performs best here: 90.7%',
    ],
    modelAcc: '90.6%',
  },
]

const NEED_POINTS = [
  {
    icon: '⚡',
    title: 'Grid Stability',
    desc: 'Accurate forecasting allows Delhi\'s grid operators (DTL) to schedule generation dispatch and avoid sudden load imbalances that cause voltage fluctuations or outages.',
  },
  {
    icon: '💰',
    title: 'Cost Optimization',
    desc: 'Over/under-procurement of power in short-term markets (IEX) is costly. Precise forecasts reduce expensive last-minute purchases and wasteful over-generation.',
  },
  {
    icon: '🌿',
    title: 'Renewable Integration',
    desc: 'Delhi is adding rooftop solar and wind. Knowing net demand helps schedule when to draw from renewables vs thermal plants, maximizing green energy use.',
  },
  {
    icon: '🌡️',
    title: 'Climate Extremes',
    desc: '2024 saw Delhi\'s hottest summer on record (49°C). ML models that capture temperature-demand correlation can better anticipate extreme weather events.',
  },
  {
    icon: '📊',
    title: 'DISCOM Planning',
    desc: 'Distribution companies (BRPL, BYPL, NDPL) use demand forecasts for substation load management, maintenance scheduling, and capital investment planning.',
  },
  {
    icon: '🏙️',
    title: 'Smart City Vision',
    desc: 'Delhi\'s smart grid initiative requires intelligent demand prediction as a foundation layer for automated demand response and dynamic pricing systems.',
  },
]

export default function Regions() {
  const navigate = useNavigate()

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 page-enter">
      <div className="text-center mb-14">
        <h1 className="text-4xl font-extrabold text-slate-800 mb-3">Delhi Power Distribution Regions</h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">
          Six distinct distribution zones with separate ML models trained for each — covering the entire National Capital Territory.
        </p>
      </div>

      {/* Map-style overview */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 mb-14 text-white">
        <h2 className="text-xl font-extrabold mb-2">Delhi Grid Overview</h2>
        <p className="text-slate-400 text-sm mb-6">National Capital Territory of Delhi — 1,484 km² — Population ~2 Crore</p>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
          {REGIONS_DATA.map(r => (
            <div key={r.id} className="rounded-2xl p-4 text-center" style={{ background: r.color + '22', border: `1px solid ${r.color}44` }}>
              <div className="text-2xl mb-1">{r.icon}</div>
              <div className="font-extrabold text-sm" style={{ color: r.color }}>{r.id}</div>
              <div className="text-slate-400 text-[10px] mt-0.5">{r.area}</div>
              <div className="mt-2 text-xs font-bold" style={{ color: r.color }}>{r.modelAcc}</div>
              <div className="text-slate-500 text-[10px]">accuracy</div>
            </div>
          ))}
        </div>
      </div>

      {/* Region detail cards */}
      <div className="space-y-6 mb-16">
        {REGIONS_DATA.map(r => (
          <div key={r.id} className={`bg-white rounded-3xl border ${r.border} shadow-sm overflow-hidden card-glow`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 p-4 sm:p-6 border-b" style={{ borderColor: r.color + '30', background: r.color + '08' }}>
              <div className="text-4xl">{r.icon}</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-extrabold text-xl text-slate-800">{r.id}</span>
                  <span className="text-slate-500 font-medium">—</span>
                  <span className="text-slate-600 font-semibold">{r.fullName}</span>
                  <span className="ml-auto bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                    {r.modelAcc} Ensemble Acc.
                  </span>
                </div>
                <div className="flex gap-4 mt-2 flex-wrap text-xs text-slate-500">
                  <span>🏢 {r.discom}</span>
                  <span>📐 {r.area}</span>
                  <span>👥 {r.population}</span>
                </div>
              </div>
            </div>
            <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{r.description}</p>
                <ul className="space-y-1.5">
                  {r.keyFeatures.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: r.color }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                {[
                  ['Peak Demand', r.peakDemand],
                  ['Annual Energy', r.annualEnergy],
                ].map(([label, val]) => (
                  <div key={label} className={`${r.bg} rounded-xl p-4 border ${r.border}`}>
                    <div className="text-xs text-slate-400 font-semibold mb-1">{label}</div>
                    <div className="font-bold text-slate-700 text-sm">{val}</div>
                  </div>
                ))}
                <button
                  onClick={() => navigate('/predict')}
                  className="w-full py-2.5 rounded-xl text-white text-sm font-bold transition-all hover:opacity-90 hover:shadow-lg"
                  style={{ background: r.color }}
                >
                  Predict {r.id} →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Need of the project */}
      <div>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Need of the Project</h2>
          <p className="text-slate-500 max-w-xl mx-auto">Why short-term electricity demand forecasting matters for Delhi's grid</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {NEED_POINTS.map(n => (
            <div key={n.title} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm card-glow">
              <div className="text-3xl mb-3">{n.icon}</div>
              <h3 className="font-bold text-slate-800 text-lg mb-2">{n.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{n.desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 bg-gradient-to-r from-primary-600 to-primary-800 rounded-3xl p-10 text-center text-white">
          <h3 className="text-2xl font-extrabold mb-3">Start Exploring the Data</h3>
          <p className="text-blue-100 mb-6">Pick any date and region combination to see the predicted demand curve with weather correlation.</p>
          <button onClick={() => navigate('/predict')} className="bg-white text-primary-700 hover:bg-blue-50 font-bold px-8 py-3 rounded-xl transition-all shadow-lg">
            Open Prediction Tool →
          </button>
        </div>
      </div>
    </div>
  )
}
