import { allPlots, PLOTS_VERSION } from './layoutData';

// Plot statuses are kept in localStorage (admin edits them).
// Sizes and map positions always come from the DTCP data in layoutData.js.
export function loadPlots() {
  try {
    const ver   = parseInt(localStorage.getItem('abivya_plots_ver') || '0');
    const saved = localStorage.getItem('abivya_plots');
    if (saved && ver === PLOTS_VERSION) {
      const byId = Object.fromEntries(JSON.parse(saved).map(p => [p.id, p]));
      return allPlots.map(p => byId[p.id]
        ? { ...p, status: byId[p.id].status, bookedBy: byId[p.id].bookedBy ?? null }
        : p);
    }
    localStorage.setItem('abivya_plots_ver', String(PLOTS_VERSION));
    localStorage.removeItem('abivya_plots');
  } catch { /* ignore */ }
  return allPlots;
}

export function savePlots(plots) {
  localStorage.setItem('abivya_plots', JSON.stringify(plots.map(({ id, status, bookedBy }) => ({ id, status, bookedBy }))));
  localStorage.setItem('abivya_plots_ver', String(PLOTS_VERSION));
}
