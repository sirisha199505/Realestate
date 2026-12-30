import { useState } from 'react';
import { STATUS } from '../../data/layoutData';

// Admin: set each plot's status. Plot numbers and sizes come from the flyer layout.
export default function AdminLayoutPlots({ store }) {
  const { plots, loaded, error, saving, refresh, setStatus, oldStatuses, uploadOldStatuses, dropOldStatuses } = store;
  const [search, setSearch] = useState('');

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

      {error && (
        <div role="alert" className="mb-5 px-4 py-3 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 text-sm flex items-center gap-4">
          <span className="flex-1">{error}</span>
          <button onClick={refresh} className="font-bold hover:underline">Reload</button>
        </div>
      )}
      {!loaded && !error && <p className="text-gray-400 text-sm mb-5">Loading plot statuses…</p>}

      {loaded && oldStatuses.length > 0 && (
        <div className="mb-5 px-4 py-3 rounded-xl border border-orange-500/30 bg-orange-500/10 text-sm">
          <p className="text-orange-400 font-bold">{oldStatuses.length} plot statuses are saved only in this browser</p>
          <p className="text-gray-400 text-xs mt-1">
            {oldStatuses.map(o => `Plot ${o.plot_no}: ${STATUS[o.status]?.label ?? o.status}`).join(' · ')}
          </p>
          <div className="flex gap-4 mt-3 text-xs font-bold">
            <button disabled={saving} onClick={uploadOldStatuses}
              className="px-4 py-2 rounded-lg bg-orange-500 text-white disabled:opacity-50">
              {saving ? 'Saving…' : 'Save to server'}
            </button>
            <button disabled={saving} className="text-gray-400 hover:underline"
              onClick={() => window.confirm('Discard the statuses saved in this browser?') && dropOldStatuses()}>
              Discard
            </button>
          </div>
        </div>
      )}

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
            <div key={plot.id} className="bg-[#0a0a14] border border-white/[0.06] rounded-xl flex items-center gap-3 px-4 py-3"
              style={plot.status === 'sold' ? { background: st.fill + '26', borderColor: st.fill } : undefined}>
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: st.fill }} />
              <div className="flex-1 min-w-0">
                <p className="text-white font-bold text-sm">Plot {plot.seqNo}</p>
                <p className="text-gray-500 text-xs">{plot.sqYards} Sq.Yds</p>
              </div>
              <select value={plot.status} disabled={!loaded || saving} onChange={e => setStatus(plot.seqNo, e.target.value)}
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
