// ── NIMZ City plot data — from page 2 of the Abivya Group flyer (public/nimz-city-brochure.pdf)
// LP No. 102/2025/H · 96 plots. Plot numbers here are the ones used for sales.
// Plots shaded pink on the flyer (8, 9, 18–21, 26, 27) start as "On Hold".
//
// x, y = centre of the plot's numbered circle on public/layout-map-flyer.webp, in % of image width / height.
// Generated from the PDF — sizes and positions should not be hand-edited.

// Version of the statuses old browsers saved locally. Do not change it: a different number
// makes plotStore.js ignore statuses that were never uploaded.
export const PLOTS_VERSION = 4;

export const MAP_IMAGE  = '/layout-map-flyer.webp';
export const MAP_ASPECT = '2801 / 2694';

export const STATUS = {
  available: { label: 'Available',  fill: '#22c55e' },
  booked:    { label: 'Booked',     fill: '#eab308' },
  sold:      { label: 'Sold',       fill: '#ef4444' },
  mortgaged: { label: 'On Hold',    fill: '#94a3b8' }, // shaded pink on the flyer
};

const RAW = [
  [1, 393, 80.41, 86.52],
  [2, 237, 79.38, 82.79],
  [3, 267, 78.60, 79.50],
  [4, 296, 77.86, 76.19],
  [5, 326, 77.00, 73.03],
  [6, 355, 76.17, 69.69],
  [7, 415, 75.37, 66.43],
  [8, 806, 74.62, 61.36],
  [9, 488, 74.15, 56.30],
  [10, 343, 73.75, 52.28],
  [11, 312, 73.47, 48.87],
  [12, 281, 73.29, 45.59],
  [13, 250, 73.08, 42.69],
  [14, 267, 68.41, 42.88],
  [15, 267, 68.52, 45.94],
  [16, 267, 68.48, 49.31],
  [17, 267, 68.46, 52.73],
  [18, 427, 68.34, 56.63],
  [19, 683, 59.98, 57.29],
  [20, 437, 59.51, 52.96],
  [21, 444, 59.32, 49.65],
  [22, 222, 61.12, 45.91],
  [23, 222, 61.12, 43.12],
  [24, 222, 57.55, 43.07],
  [25, 222, 57.55, 46.10],
  [26, 265, 50.86, 43.58],
  [27, 250, 47.25, 42.88],
  [28, 173, 39.79, 39.06],
  [29, 210, 39.64, 35.75],
  [30, 187, 39.64, 32.18],
  [31, 187, 39.62, 28.70],
  [32, 233, 39.61, 25.27],
  [33, 250, 36.43, 25.28],
  [34, 200, 36.49, 28.76],
  [35, 200, 36.49, 32.22],
  [36, 314, 36.30, 36.21],
  [37, 340, 29.87, 33.37],
  [38, 200, 29.90, 29.01],
  [39, 250, 29.90, 25.46],
  [40, 250, 26.67, 25.37],
  [41, 200, 26.59, 28.84],
  [42, 240, 26.50, 32.53],
  [43, 371, 7.18, 17.74],
  [44, 327, 7.33, 14.60],
  [45, 300, 7.56, 11.61],
  [46, 272, 7.78, 8.32],
  [47, 301, 7.99, 4.81],
  [48, 369, 15.38, 8.29],
  [49, 220, 15.49, 12.02],
  [50, 220, 15.49, 14.95],
  [51, 245, 15.49, 17.82],
  [52, 244, 19.66, 17.82],
  [53, 220, 19.59, 15.06],
  [54, 220, 19.50, 12.03],
  [55, 258, 19.50, 9.06],
  [56, 254, 26.42, 11.42],
  [57, 180, 26.50, 14.95],
  [58, 200, 26.47, 17.79],
  [59, 200, 29.93, 17.85],
  [60, 360, 30.05, 13.64],
  [61, 310, 46.71, 20.65],
  [62, 183, 46.74, 24.48],
  [63, 183, 46.74, 27.22],
  [64, 183, 46.74, 29.98],
  [65, 183, 46.74, 32.72],
  [66, 239, 46.73, 35.58],
  [67, 239, 50.60, 35.60],
  [68, 183, 50.55, 32.72],
  [69, 183, 50.55, 29.98],
  [70, 183, 50.55, 27.22],
  [71, 183, 50.55, 24.48],
  [72, 229, 50.48, 21.58],
  [73, 218, 57.50, 23.47],
  [74, 200, 57.42, 26.50],
  [75, 200, 57.32, 29.54],
  [76, 200, 57.44, 32.41],
  [77, 250, 57.38, 35.44],
  [78, 250, 61.17, 35.49],
  [79, 200, 61.17, 32.34],
  [80, 200, 61.24, 29.46],
  [81, 338, 61.19, 25.50],
  [82, 189, 68.03, 26.28],
  [83, 208, 68.09, 29.88],
  [84, 238, 68.53, 32.78],
  [85, 338, 68.90, 35.74],
  [86, 207, 81.62, 49.51],
  [87, 222, 82.18, 52.37],
  [88, 222, 82.66, 55.62],
  [89, 189, 83.14, 58.71],
  [90, 189, 83.63, 61.44],
  [91, 186, 85.27, 48.84],
  [92, 200, 85.64, 51.63],
  [93, 200, 86.06, 55.15],
  [94, 170, 86.58, 58.04],
  [95, 170, 87.00, 60.91],
  [96, 430, 86.26, 64.39],
];

const ON_HOLD = [8, 9, 18, 19, 20, 21, 26, 27];

export const allPlots = RAW.map(([no, sqYards, x, y]) => ({
  id: `P-${no}`,
  seqNo: no,
  sqYards,
  x,
  y,
  status: ON_HOLD.includes(no) ? 'mortgaged' : 'available',
  bookedBy: null,
}));

// Figures printed on the DTCP layout sheet
export const LAYOUT_INFO = {
  title: 'Proposed layout plan in Sy.No. 65/P of Venkatapur Grampanchayat, Kohir Mandal, Sangareddy District',
  totalSiteArea: 'Ac. 9.220 Cents (44,624.80 Sq.Yds)',
  plots: 96,
  scale: '1" = 66\'-0"',
  landUse: [
    // [description, acres, sq.yds, %]
    ['Open space',   '0.852', '4,126',    '10.10'],
    ['Roads',        '2.388', '11,558.5', '28.29'],
    ['Plotted area', '5.201', '25,172',   '61.61'],
    ['Layout area',  '8.441', '40,856',   '100.00'],
  ],
  mortgaged: 'Plot Nos. 8, 9, 18 to 21, 26 and 27 (8 plots) are on hold. They will open for sale once released.',
};
