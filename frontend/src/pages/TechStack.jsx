const CATEGORIES = [
  {
    name: 'Machine Learning',
    color: 'from-orange-500 to-red-500',
    icon: '🤖',
    tools: [
      {
        name: 'XGBoost',
        version: '2.x',
        role: 'Gradient Boosted Trees — Model 1 of 3',
        desc: 'Extreme Gradient Boosting. Trained with 1200 estimators, learning rate 0.04, max depth 7. Uses histogram-based tree method for speed. Early stopping on validation MAE.',
        config: 'n_estimators=1200, lr=0.04, max_depth=7, subsample=0.80, colsample=0.80',
        badge: 'bg-orange-100 text-orange-700',
      },
      {
        name: 'LightGBM',
        version: '4.x',
        role: 'Leaf-wise Gradient Boosting — Model 2 of 3',
        desc: 'Microsoft\'s LightGBM with leaf-wise tree growth. 1500 estimators, 63 num_leaves. Fastest training among the three. Often achieves best individual accuracy.',
        config: 'n_estimators=1500, lr=0.03, num_leaves=63, min_child_samples=20',
        badge: 'bg-green-100 text-green-700',
      },
      {
        name: 'CatBoost',
        version: '1.x',
        role: 'Ordered Boosting — Model 3 of 3',
        desc: 'Yandex\'s CatBoost with ordered boosting to prevent target leakage. Depth 7, L2 regularization 3.0. Best performer on MES region due to small-scale data handling.',
        config: 'iterations=1500, lr=0.04, depth=7, l2_leaf_reg=3.0',
        badge: 'bg-yellow-100 text-yellow-700',
      },
      {
        name: 'Scikit-learn',
        version: '1.4.x',
        role: 'Metrics & Preprocessing utilities',
        desc: 'Used for MAE, RMSE, R² metric computation, and StandardScaler. Also provides train/val split utilities and model evaluation framework.',
        config: 'MAE, RMSE, R², MAPE computation',
        badge: 'bg-blue-100 text-blue-700',
      },
    ],
  },
  {
    name: 'Data Processing',
    color: 'from-teal-500 to-emerald-500',
    icon: '📊',
    tools: [
      {
        name: 'Pandas',
        version: '2.x',
        role: 'Data manipulation & feature engineering',
        desc: 'Core data processing library. Used for merging SLDC + weather datasets, datetime parsing, groupby aggregation from 5-min to hourly, holiday flag generation.',
        config: '5-min → hourly aggregation, datetime indexing',
        badge: 'bg-teal-100 text-teal-700',
      },
      {
        name: 'NumPy',
        version: '1.26.x',
        role: 'Numerical computing & cyclic features',
        desc: 'Used for sine/cosine cyclic feature computation (hour, month, day-of-week), array operations for ensemble weighting, and statistical calculations.',
        config: 'np.sin/cos for cyclic encoding, array ops',
        badge: 'bg-indigo-100 text-indigo-700',
      },
      {
        name: 'Joblib',
        version: '1.3.x',
        role: 'Model serialization & parallel loading',
        desc: 'Saves and loads all 24 model files (6 regions × 3 models + 6 weight files) efficiently. Used in production backend for fast model loading at startup.',
        config: 'joblib.dump/load — 24 .pkl files total',
        badge: 'bg-gray-100 text-gray-700',
      },
    ],
  },
  {
    name: 'Backend',
    color: 'from-slate-600 to-slate-800',
    icon: '⚙️',
    tools: [
      {
        name: 'Flask',
        version: '3.x',
        role: 'REST API server',
        desc: 'Python micro-framework serving the prediction API. Handles POST /api/predict, GET /api/regions, GET /api/health. Runs on port 5000 in development.',
        config: 'Flask-CORS enabled, debug mode for dev',
        badge: 'bg-slate-100 text-slate-700',
      },
      {
        name: 'Flask-CORS',
        version: '4.x',
        role: 'Cross-Origin Resource Sharing',
        desc: 'Allows the React frontend (port 5173) to make API calls to Flask backend (port 5000) during development. In production, same-origin deployment eliminates the need.',
        config: 'CORS(app) — allows all origins in dev',
        badge: 'bg-slate-100 text-slate-700',
      },
      {
        name: 'Open-Meteo API',
        version: 'Free tier',
        role: 'Real-time & historical weather data',
        desc: 'Free, open-source weather API. Archive endpoint for past dates, forecast endpoint for future dates. Fetches temperature, humidity, apparent temp, precipitation, wind speed, cloud cover at hourly resolution for Delhi coordinates.',
        config: 'lat=28.6139, lon=77.209, tz=Asia/Kolkata',
        badge: 'bg-sky-100 text-sky-700',
      },
      {
        name: 'Requests',
        version: '2.31.x',
        role: 'HTTP client for Open-Meteo calls',
        desc: 'Python HTTP library used to call Open-Meteo REST API from the Flask backend. Handles timeout, error handling, and JSON parsing of weather responses.',
        config: 'timeout=15s, auto JSON parsing',
        badge: 'bg-blue-100 text-blue-700',
      },
    ],
  },
  {
    name: 'Frontend',
    color: 'from-blue-500 to-cyan-500',
    icon: '🎨',
    tools: [
      {
        name: 'React 18',
        version: '18.2',
        role: 'UI component library',
        desc: 'Frontend UI built with React functional components and hooks (useState, useEffect). React Router v6 for client-side navigation between Home, Predict, Regions, About, TechStack pages.',
        config: 'React Router v6, functional components, hooks',
        badge: 'bg-blue-100 text-blue-700',
      },
      {
        name: 'Vite',
        version: '5.1',
        role: 'Build tool & dev server',
        desc: 'Lightning-fast build tool replacing Create React App. HMR (Hot Module Replacement) for instant updates. API proxy configured to forward /api/* calls to Flask on port 5000.',
        config: 'proxy: /api → localhost:5000',
        badge: 'bg-purple-100 text-purple-700',
      },
      {
        name: 'Tailwind CSS',
        version: '3.4',
        role: 'Utility-first CSS framework',
        desc: 'All styling done via Tailwind utility classes. Custom color palette (primary blue), custom fonts (Plus Jakarta Sans), and custom utilities (glass, card-glow, btn-primary) defined in index.css.',
        config: 'Custom primary palette, JIT mode',
        badge: 'bg-cyan-100 text-cyan-700',
      },
      {
        name: 'Recharts',
        version: '2.12',
        role: 'Data visualization charts',
        desc: 'React-based charting library. Used for AreaChart (demand curve), LineChart (multi-region comparison + weather), BarChart (hourly bars). Custom tooltip component for clean data display.',
        config: 'AreaChart, LineChart, BarChart, custom tooltips',
        badge: 'bg-rose-100 text-rose-700',
      },
      {
        name: 'Axios',
        version: '1.6',
        role: 'HTTP client for API calls',
        desc: 'Promise-based HTTP client. Handles POST requests to /api/predict with date+region payload. Parallel multi-region requests with Promise.all() for simultaneous predictions.',
        config: 'Promise.all() for parallel region requests',
        badge: 'bg-violet-100 text-violet-700',
      },
    ],
  },
]

const ARCH_FLOW = [
  { step: 1, label: 'User Input', sub: 'Date + Regions', icon: '🖥️', color: 'bg-blue-600' },
  { step: 2, label: 'React Frontend', sub: 'Vite + Tailwind', icon: '⚛️', color: 'bg-cyan-600' },
  { step: 3, label: 'Flask API', sub: '/api/predict', icon: '🐍', color: 'bg-green-600' },
  { step: 4, label: 'Open-Meteo', sub: 'Weather fetch', icon: '🌤️', color: 'bg-amber-600' },
  { step: 5, label: 'Feature Build', sub: '26 features', icon: '🔧', color: 'bg-purple-600' },
  { step: 6, label: 'ML Ensemble', sub: 'XGB+LGB+CAT', icon: '🤖', color: 'bg-red-600' },
  { step: 7, label: 'Response', sub: '24h predictions', icon: '📈', color: 'bg-slate-700' },
]

export default function TechStack() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 page-enter">
      <div className="text-center mb-14">
        <h1 className="text-4xl font-extrabold text-slate-800 mb-3">Tech Stack</h1>
        <p className="text-slate-500 max-w-xl mx-auto text-lg">
          Every library, framework, and API used to build PowerPulse — with configuration details.
        </p>
      </div>

      {/* Architecture flow */}
      <div className="bg-slate-900 rounded-3xl p-8 mb-14 text-white overflow-x-auto">
        <h2 className="text-lg font-extrabold mb-6 text-center text-slate-300">Request Flow Architecture</h2>
        <div className="flex items-center gap-2 justify-center flex-wrap">
          {ARCH_FLOW.map((s, i) => (
            <div key={s.step} className="flex items-center gap-2">
              <div className="text-center">
                <div className={`w-12 h-12 ${s.color} rounded-xl flex items-center justify-center text-xl mb-2 mx-auto`}>
                  {s.icon}
                </div>
                <div className="text-xs font-bold text-white">{s.label}</div>
                <div className="text-[10px] text-slate-400">{s.sub}</div>
              </div>
              {i < ARCH_FLOW.length - 1 && (
                <div className="text-slate-600 text-xl font-bold flex-shrink-0 mb-4">→</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-12">
        {CATEGORIES.map(cat => (
          <div key={cat.name}>
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-xl`}>
                {cat.icon}
              </div>
              <h2 className="text-2xl font-extrabold text-slate-800">{cat.name}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {cat.tools.map(tool => (
                <div key={tool.name} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm card-glow">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-extrabold text-slate-800 text-lg">{tool.name}</h3>
                        <span className="text-xs text-slate-400 font-mono">v{tool.version}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${tool.badge}`}>
                          {tool.role.split('—')[0].trim()}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 italic">{tool.role}</p>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed mb-3">{tool.desc}</p>
                  <div className="bg-slate-50 rounded-xl px-4 py-2.5 border border-slate-100">
                    <span className="text-xs text-slate-400 font-semibold">Config: </span>
                    <code className="text-xs text-slate-700 font-mono">{tool.config}</code>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Dataset info */}
      <div className="mt-14 bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
        <h2 className="text-2xl font-extrabold text-slate-800 mb-6">Training Data</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            ['Source', 'Delhi SLDC'],
            ['Resolution', '5-minute intervals'],
            ['Period', 'Jan 2022 – Apr 2026'],
            ['Train/Test', '2022–2025 / 2026'],
          ].map(([k, v]) => (
            <div key={k} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <div className="text-xs text-slate-400 font-semibold mb-1">{k}</div>
              <div className="font-bold text-slate-700 text-sm">{v}</div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
            <div className="text-xs font-bold text-blue-600 mb-2 uppercase tracking-wide">SLDC Dataset</div>
            <ul className="text-sm text-slate-600 space-y-1">
              <li>• 5-minute demand readings for 6 regions</li>
              <li>• ~700,000 rows of raw data</li>
              <li>• Aggregated to ~35,000 hourly rows for training</li>
              <li>• Outlier winsorization at 0.5–99.5 percentile</li>
            </ul>
          </div>
          <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
            <div className="text-xs font-bold text-amber-600 mb-2 uppercase tracking-wide">Weather Dataset</div>
            <ul className="text-sm text-slate-600 space-y-1">
              <li>• Open-Meteo historical + forecast API</li>
              <li>• 6 variables: temp, humidity, feels_like, precip, wind, cloud</li>
              <li>• Delhi coordinates: 28.6139°N, 77.209°E</li>
              <li>• Timezone: Asia/Kolkata (IST)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
