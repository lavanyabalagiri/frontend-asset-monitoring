// import React, { useState } from 'react';
// import { Search, Filter, Calendar, ChevronDown, Layers, Compass } from 'lucide-react';
// import DropdownFilter from './DropdownFilter';

// const METRICS_DATA = {
//   total: 2890,
//   connectedSLA: 4390,
// };

// const tabs = ['Fixed', 'Linear', 'Non-Master', 'Master'];

// export const Header = () => {
//   const [activeTab, setActiveTab] = useState('Master');

//   return (
//     <header className="bg-gray-900/95 p-4 flex items-center justify-between shadow-lg z-10 backdrop-blur-sm border-b border-gray-800">
//       <div className="flex items-center space-x-6">
//         {/* Tabs */}
//         <div className="flex space-x-1 p-1 bg-gray-800 rounded-xl shadow-inner">
//           {tabs.map(tab => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`px-3 py-1.5 text-sm font-semibold rounded-lg transition duration-200 ${
//                 activeTab === tab
//                   ? 'bg-yellow-500 text-gray-900 shadow-md'
//                   : 'text-gray-400 hover:bg-gray-700 hover:text-white'
//               }`}
//             >
//               {tab}
//             </button>
//           ))}
//         </div>

//         {/* Metrics */}
//         <div className="hidden lg:flex space-x-6 text-sm font-medium">
//           <div>
//             <span className="text-gray-400">Total</span>
//             <p className="text-lg font-bold text-white leading-tight">{METRICS_DATA.total}</p>
//           </div>
//           <div>
//             <span className="text-gray-400">Connected SLA</span>
//             <p className="text-lg font-bold text-white leading-tight">{METRICS_DATA.connectedSLA}</p>
//           </div>
//         </div>
//       </div>

//       {/* Filters and Actions */}
//       <div className="flex items-center space-x-3">
//         {/* Dropdown Filters */}
//         <div className="hidden md:flex space-x-3">
//           <DropdownFilter label="Date" icon={Calendar} options={['Today', 'Last 7 Days', 'Last 30 Days']} />
//           <DropdownFilter label="Chainage" icon={ChevronDown} options={['0-10km', '10-20km', '20-30km']} />
//           <DropdownFilter label="Assets" icon={Layers} options={['Solar', 'DB Box', 'Signboards']} />
//           <DropdownFilter label="Direction" icon={Compass} options={['North', 'South', 'East', 'West']} />
//         </div>

//         {/* Action Buttons */}
//         <button className="px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition duration-150 shadow-md flex items-center">
//           <Search className="w-4 h-4 mr-2" />
//           Search Anomaly ID
//         </button>
//         <button className="px-3 py-2 text-sm font-medium text-gray-300 bg-gray-700 rounded-lg hover:bg-gray-600 transition duration-150 shadow-md flex items-center">
//           <Filter className="w-4 h-4 mr-1" />
//           More Filters
//         </button>
//       </div>
//     </header>
//   );
// };
