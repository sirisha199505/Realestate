import { useState, useEffect } from 'react';
import { X, CheckCircle } from 'lucide-react';
import CallButton from '../components/CallButton';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';
import { STATUS, MAP_IMAGE, MAP_ASPECT, LAYOUT_INFO } from '../data/layoutData';
import { propertyInfo } from '../data/propertyData';
import { usePlots } from '../data/plotStore';
import { playPop } from '../utils/playPop';

function StatusText({ status }) {
  const st = STATUS[status];
  return (
    <span className="inline-flex items-center gap-1.5" style={{ color: st.fill }}>
      <span className="w-2 h-2 rounded-full" style={{ background: st.fill }} />
      {st.label}
    </span>
  );
}

// ── Popup shown when a plot is clicked ─────────────────────────────────────
function PlotModal({ plot, onClose, onUpdate, isAdmin, busy, error }) {
  const [form, setForm]       = useState({ name: '', phone: '' });
  const [sent, setSent]       = useState(false);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed]   = useState(false);
  const canEnquire = plot.status === 'available' || plot.status === 'booked';

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setFailed(false);
    try {
      await api.submitEnquiry({
        ...form,
        plotSize: `${plot.sqYards} Sq Yds`,
        source: 'layout_plan',
        message: `Interested in Plot ${plot.seqNo} (${plot.sqYards} Sq Yds)`,
      });
      setSent(true);
    } catch (err) {
      console.error('Enquiry error:', err.message);
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = e => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [onClose]);

  const input = 'w-full h-10 bg-transparent border border-white/15 rounded px-3 text-white text-sm focus:border-orange-500 focus:outline-none placeholder:text-gray-500';

  return (
    <div className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={`Plot ${plot.seqNo}`}
        className="modal-pop bg-[#0d0d1a] border border-white/10 rounded-lg w-full max-w-sm" onClick={e => e.stopPropagation()}>
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
          <p className="text-white font-semibold">Plot No. {plot.seqNo}</p>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><X size={20} /></button>
        </div>

        <div className="p-5 space-y-5 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Size</span>
            <span className="text-white">{plot.sqYards} Sq.Yds</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Status</span>
            <StatusText status={plot.status} />
          </div>

          {isAdmin && (
            <div className="grid grid-cols-4 gap-2">
              {Object.entries(STATUS).map(([s, v]) => (
                <button key={s} disabled={busy} onClick={() => onUpdate(plot.seqNo, s)}
                  className="text-[11px] py-1.5 rounded border"
                  style={plot.status === s ? { color: v.fill, borderColor: v.fill } : { borderColor: '#374151', color: '#6b7280' }}>
                  {v.label}
                </button>
              ))}
            </div>
          )}
          {isAdmin && error && <p role="alert" className="text-red-400 text-xs text-center">{error}</p>}

          {plot.status === 'sold' && <p className="text-gray-400 text-center">This plot has been sold.</p>}

          {plot.status === 'mortgaged' && (
            <p className="text-gray-400 text-center">
              This plot is on hold and not for sale right now. It will open for sale later.
            </p>
          )}

          {canEnquire && (sent ? (
            <div className="text-center">
              <CheckCircle size={28} className="text-green-400 mx-auto mb-2" />
              <p className="text-white font-semibold">Enquiry sent</p>
              <p className="text-gray-400 text-xs">We will call you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <input required placeholder="Your name" value={form.name}
                onChange={e => setForm(v => ({ ...v, name: e.target.value }))} className={input} />
              <input required type="tel" placeholder="Phone number" value={form.phone}
                onChange={e => setForm(v => ({ ...v, phone: e.target.value }))} className={input} />
              <button type="submit" disabled={loading}
                className="w-full h-10 rounded bg-orange-500 hover:bg-orange-600 text-white font-semibold disabled:opacity-50">
                {loading ? 'Sending…' : plot.status === 'booked' ? 'Join waitlist' : 'Enquire'}
              </button>
              {failed && (
                <p role="alert" className="text-red-400 text-xs text-center">
                  Your enquiry was not sent. Please try again, or call us below.
                </p>
              )}
            </form>
          ))}

          <div className="text-center pt-1">
            <CallButton iconSize={13} className="text-orange-400 hover:underline" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────
export default function LayoutPlan() {
  const { adminUser, adminToken } = useAuth();
  const { approvalDetails, rera } = propertyInfo;
  const { plots, loaded, error, saving, setStatus } = usePlots(adminToken);
  const [selectedId, setSelectedId] = useState(null);

  const openPlot = id => {
    playPop();
    setSelectedId(id);
  };

  const selected = plots.find(p => p.id === selectedId);
  const count = s => plots.filter(p => p.status === s).length;

  return (
    <div className="bg-[#0d0d1a] min-h-screen pb-20">
      <div className="px-4 sm:px-8 py-10 max-w-6xl mx-auto">

        <h1 className="text-2xl sm:text-3xl font-bold text-white">Layout Plan</h1>
        <p className="text-gray-400 text-sm mt-1">
          DTCP approved · {approvalDetails.lpNo} · RERA {rera.registrationNo}
        </p>

        {/* Legend */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6 mb-3 text-sm">
          {Object.entries(STATUS).map(([k, v]) => (
            <span key={k} className="inline-flex items-center gap-2 text-gray-300">
              <span className="w-3 h-3 rounded-full" style={{ background: v.fill }} />
              {v.label} ({count(k)})
            </span>
          ))}
          <span className="text-gray-500 sm:ml-auto">Click a plot to check if it is available.</span>
        </div>

        {!loaded && (
          <p role="status" className="text-amber-400 text-sm mb-3">
            {error
              ? 'Live plot status could not be loaded. Please call us to confirm availability.'
              : 'Checking the latest plot status…'}
          </p>
        )}

        {/* Clickable layout map */}
        <div className="rounded-lg overflow-x-auto bg-white">
          <div className="relative min-w-[1000px]" style={{ aspectRatio: MAP_ASPECT }}>
            <img src={MAP_IMAGE} alt="NIMZ City layout plan" draggable={false}
              className="absolute inset-0 w-full h-full select-none" />
            {plots.map(p => {
              const st = STATUS[p.status];
              return (
                <button
                  key={p.id}
                  onClick={() => openPlot(p.id)}
                  title={`Plot ${p.seqNo} · ${p.sqYards} Sq.Yds · ${st.label}`}
                  aria-label={`Plot ${p.seqNo}, ${st.label}`}
                  className={`absolute rounded-full -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-125 ${p.id === selectedId ? 'plot-pop' : ''}`}
                  style={{
                    left: `${p.x}%`, top: `${p.y}%`, width: '2%', aspectRatio: '1',
                    // Sold plots are solid red with the number in white; others stay see-through
                    background: p.status === 'sold' ? st.fill : st.fill + '55',
                    border: `2px solid ${st.fill}`,
                    boxShadow: p.id === selectedId ? '0 0 0 3px #f97316' : 'none',
                  }}
                >
                  {p.status === 'sold' && (
                    <span className="absolute inset-0 flex items-center justify-center text-white text-[10px] font-bold leading-none">{p.seqNo}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Details printed on the DTCP layout */}
        <div className="grid md:grid-cols-2 gap-8 mt-10 text-sm">
          <div className="space-y-3 text-gray-300">
            <h2 className="text-white font-semibold text-lg">Layout details</h2>
            <p className="text-gray-400">{LAYOUT_INFO.title}.</p>
            <p><span className="text-gray-500">Total site area:</span> {LAYOUT_INFO.totalSiteArea}</p>
            <p><span className="text-gray-500">No. of plots:</span> {LAYOUT_INFO.plots}</p>
            <p className="text-gray-400">{LAYOUT_INFO.mortgaged}</p>
          </div>

          <div>
            <h2 className="text-white font-semibold text-lg mb-3">Land use</h2>
            <table className="w-full border border-white/10">
              <thead className="text-gray-400 text-left bg-white/[0.03]">
                <tr>
                  <th className="px-3 py-2 font-medium">Description</th>
                  <th className="px-3 py-2 font-medium text-right">Acres</th>
                  <th className="px-3 py-2 font-medium text-right">Sq.Yds</th>
                  <th className="px-3 py-2 font-medium text-right">%</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-gray-200">
                {LAYOUT_INFO.landUse.map(([d, ac, sy, pc], i, arr) => (
                  <tr key={d} className={i === arr.length - 1 ? 'font-semibold text-white' : ''}>
                    <td className="px-3 py-2">{d}</td>
                    <td className="px-3 py-2 text-right">{ac}</td>
                    <td className="px-3 py-2 text-right">{sy}</td>
                    <td className="px-3 py-2 text-right">{pc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-gray-500 text-sm mt-10">
          To book a site visit, <CallButton iconSize={13} className="text-orange-400 hover:underline" />
        </p>
      </div>

      {selected && (
        <PlotModal plot={selected} onClose={() => setSelectedId(null)} onUpdate={setStatus}
          isAdmin={!!adminUser} busy={!loaded || saving} error={error} />
      )}
    </div>
  );
}
