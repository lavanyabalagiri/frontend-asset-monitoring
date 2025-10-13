// import React from 'react';
// import { Share2, Download, Info } from 'lucide-react';

// // Breakdown Item (Progress Bar)
// const BreakdownItem = ({ title, value, total }) => {
//   const percentage = Math.min(100, Math.round((value / total) * 100));
//   const displayValue = `${value}/${total}`;

//   return (
//     <div className="mb-3">
//       <div className="flex justify-between items-center text-sm font-medium text-gray-300 mb-1">
//         <span>{title}</span>
//         <span className="text-gray-400">{displayValue}</span>
//       </div>
//       <div className="relative w-full h-1.5 bg-gray-700 rounded-full">
//         <div
//           className="h-1.5 rounded-full bg-yellow-500 transition-all duration-500"
//           style={{ width: `${percentage}%` }}
//         ></div>
//       </div>
//     </div>
//   );
// };

// // Breakdown Card (Electrical or Maintenance)
// const BreakdownCard = ({ title, data, showAnomaly }) => (
//   <div className="bg-gray-800/80 p-4 rounded-xl shadow-lg mb-6 backdrop-blur-sm border border-gray-700">
//     <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-2">
//       <h3 className="text-lg font-semibold text-gray-100">{title}</h3>
//       <div className="flex space-x-2">
//         <button className="text-gray-400 hover:text-white transition duration-150"><Share2 className="w-4 h-4" /></button>
//         <button className="text-gray-400 hover:text-white transition duration-150"><Download className="w-4 h-4" /></button>
//       </div>
//     </div>
//     {showAnomaly && (
//       <div className="mb-4 text-sm font-semibold text-gray-400">
//         Anomalies <span className="text-yellow-500">40</span>/<span className="text-gray-500">450</span>
//       </div>
//     )}
//     <div className="space-y-4">
//       {data.map(item => (
//         <BreakdownItem key={item.title} {...item} />
//       ))}
//     </div>
//   </div>
// );

// // Right Sidebar wrapper component
// export const RightSidebar = () => {
//   const BREAKDOWN_DATA = {
//     electrical: [
//       { title: 'Anomalies', value: 40, total: 450 },
//       { title: 'Rectified', value: 40, total: 40 },
//       { title: 'Cement SLA', value: 40, total: 40 },
//       { title: 'DB Box', value: 5, total: 35 },
//       { title: 'ECB (EOS)', value: 21, total: 84 },
//     ],
//     maintenance: [
//       { title: 'Hectometer Stone', value: 12, total: 305 },
//       { title: 'Kilometer Stone', value: 19, total: 141 },
//       { title: 'Signboard Caution Board', value: 43, total: 210 },
//       { title: 'Signboard Gantry Board', value: 2, total: 21 },
//       { title: 'Signboard Fixed Board', value: 33, total: 282 },
//       { title: 'Signboard Homeden Board', value: 70, total: 350 },
//       { title: 'Signboard Mandatory Board', value: 7, total: 53 },
//       { title: 'Solar Brinker', value: 2, total: 68 },
//     ]
//   };

//   return (
//     <div className="w-80 bg-gray-900/90 flex-shrink-0 p-4 overflow-y-auto shadow-2xl z-30 backdrop-blur-sm border-l border-gray-800">
//       <div className="flex justify-end mb-4">
//         <button className="text-gray-500 hover:text-yellow-500 transition duration-150"><Info className="w-5 h-5" /></button>
//       </div>
//       <h2 className="text-2xl font-bold text-gray-100 mb-6">Asset Insights</h2>

//       <BreakdownCard title="Electrical Breakdown" data={BREAKDOWN_DATA.electrical} showAnomaly={true} />
//       <BreakdownCard title="Maintenance Breakdown" data={BREAKDOWN_DATA.maintenance} showAnomaly={false} />

//       {/* Scroll spacer */}
//       <div className="h-12"></div>
//     </div>
//   );
// };
