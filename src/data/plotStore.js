import { useCallback, useEffect, useState } from 'react';
import { api } from '../api';
import { allPlots, PLOTS_VERSION } from './layoutData';

// Plot statuses live on the server, so every admin and visitor sees the same thing.
// Sizes and map positions always come from the flyer data in layoutData.js.

const CACHE_KEY = 'abivya_plots_server'; // last server answer, shown while a fresh one loads
const OLD_KEY   = 'abivya_plots';        // statuses saved only in this browser by the old version

const withStatuses = rows => {
  const byNo = Object.fromEntries(rows.map(r => [r.plot_no, r.status]));
  return allPlots.map(p => byNo[p.seqNo] ? { ...p, status: byNo[p.seqNo] } : p);
};

function readCache() {
  try { return withStatuses(JSON.parse(localStorage.getItem(CACHE_KEY)) || []); }
  catch { return allPlots; }
}

// Plots the old version put on hold by default; these were not chosen by an admin
const OLD_ON_HOLD = [1, 2, 3, 4, 5, 20, 21, 22, 23, 24, 42, 43, 44, 45];

// Statuses the old version saved in this browser and never sent to the server
function readOldStatuses() {
  try {
    if (Number(localStorage.getItem('abivya_plots_ver')) !== PLOTS_VERSION) return [];
    const saved = Object.fromEntries((JSON.parse(localStorage.getItem(OLD_KEY)) || []).map(p => [p.id, p.status]));
    return allPlots
      .filter(p => saved[p.id] && saved[p.id] !== (OLD_ON_HOLD.includes(p.seqNo) ? 'mortgaged' : 'available'))
      .map(p => ({ plot_no: p.seqNo, status: saved[p.id] }));
  } catch { return []; }
}

export function usePlots(adminToken) {
  const [plots, setPlots]             = useState(readCache);
  const [loaded, setLoaded]           = useState(false);
  const [error, setError]             = useState('');
  const [saving, setSaving]           = useState(false);
  const [oldStatuses, setOldStatuses] = useState(readOldStatuses);

  const accept = useCallback(res => {
    // An API without the plots route answers with something that is not a list
    if (!Array.isArray(res.data)) throw new Error('The server did not return plot statuses.');
    setPlots(withStatuses(res.data));
    setLoaded(true);
    setError('');
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(res.data)); } catch { /* cache only */ }
  }, []);

  const refresh = useCallback(
    () => api.getPlots().then(accept).catch(err => setError(err.message || 'Could not load plot statuses.')),
    [accept],
  );

  useEffect(() => { refresh(); }, [refresh]);

  // Returns true once the server has saved the change
  const save = async changes => {
    setSaving(true);
    try {
      accept(await api.updatePlots(changes, adminToken));
      return true;
    } catch (err) {
      setError(`Not saved: ${err.message}`);
      return false;
    } finally {
      setSaving(false);
    }
  };

  const setStatus = (plotNo, status) => save([{ plot_no: plotNo, status }]);

  const dropOldStatuses = () => {
    localStorage.removeItem(OLD_KEY);
    setOldStatuses([]);
  };

  const uploadOldStatuses = async () => {
    if (await save(oldStatuses)) dropOldStatuses();
  };

  return { plots, loaded, error, saving, refresh, setStatus, oldStatuses, uploadOldStatuses, dropOldStatuses };
}
