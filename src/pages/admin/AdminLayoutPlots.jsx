import { useState } from 'react';
import { STATUS } from '../../data/layoutData';
import { loadPlots, savePlots } from '../../data/plotStore';

// Admin: set each plot's status. Plot numbers and sizes come from the DTCP layout.
export default function AdminLayoutPlots() {
  const [plots, setPlots]   = useState(loadPlots);
  const [search, setSearch] = useState('');

  const setStatus = (id, status) => setPlots(prev => {
    const next = prev.map(p => p.id === id ? { ...p, status } : p);
    savePlots(next);
    return next;
  });

  const visible = plots.filter(p => !search || String(p.seqNo) === search.trim() || p.status.includes(search.trim().toLowerCase()));

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-white font-black text-xl" style={{ fontFamily: 'Playfair Display,serif' }}>
            Layout Plan — {plots.length} Plots
          </h2>
          <p className="text-gray-500 text-xs mt-1">Change a plot's status. It shows on the public layout map.</p>
        </div>
        <div className="sm:ml-auto flex gap-3 text-xs font-bold flex-wrap">
          {Object.entries(STATUS).map(([k, v]) => (
            <span key={k} className="px-3 py-1 rounded-full border"
              style={{ background: v.fill + '18', color: v.fill, borderColor: v.fill + '44' }}>
              {v.label}: {plots.filter(p => p.status === k).length}
            </span>
          ))}
        </div>
      </div>

      <input
        placeholder="Plot no or status…"
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full sm:w-72 h-9 bg-[#0a0a14] border border-white/10 rounded-full px-4 text-white text-xs focus:border-orange-500/50 focus:outline-none placeholder:text-gray-600 mb-5"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {visible.map(plot => {
          const st = STATUS[plot.status];
          return (
            <div key={plot.id} className="bg-[#0a0a14] border border-white/[0.06] rounded-xl flex items-center gap-3 px-4 py-3">
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: st.fill }} />
              <div className="flex-1 min-w-0">
                <p className="text-white font-bold text-sm">Plot {plot.seqNo}</p>
                <p className="text-gray-500 text-xs">{plot.sqYards} Sq.Yds</p>
              </div>
              <select value={plot.status} onChange={e => setStatus(plot.id, e.target.value)}
                className="h-9 bg-[#0d0d1a] border border-white/10 rounded-lg px-2 text-sm focus:border-orange-500 focus:outline-none"
                style={{ color: st.fill }}>
                {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
            </div>
          );
        })}
      </div>
    </div>
  );
}
