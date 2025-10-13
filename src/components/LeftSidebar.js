// import React from 'react';
// import { Globe, LayoutDashboard, Boxes, Route, ClipboardList, FileText, Settings, Menu } from 'lucide-react';

// const NAVIGATION_ITEMS = [
//   { name: 'Site', icon: Globe, current: false },
//   { name: 'Overview', icon: LayoutDashboard, current: false },
//   { name: 'Asset Library', icon: Boxes, current: true }, // Highlighted item
//   { name: 'Tracking', icon: Route, current: false },
//   { name: 'Work Order', icon: ClipboardList, current: false },
//   { name: 'Reports', icon: FileText, current: false },
//   { name: 'Settings', icon: Settings, current: false },
// ];

// export const LeftSidebar = () => {
//   return (
//     <div className="w-20 bg-gray-800/90 flex flex-col items-center py-6 shadow-2xl z-30 backdrop-blur-sm border-r border-gray-700">
//       {/* Logo/Branding */}
//       <div className="text-xl font-bold text-yellow-500 mb-10">SR</div>

//       {/* Navigation Links */}
//       <nav className="flex-1 space-y-4">
//         {NAVIGATION_ITEMS.map((item) => (
//           <a
//             key={item.name}
//             href="#"
//             className={`p-3 rounded-xl transition duration-200 group flex flex-col items-center space-y-1 ${
//               item.current
//                 ? 'bg-yellow-500 text-gray-900 shadow-xl'
//                 : 'text-gray-400 hover:bg-gray-700 hover:text-white'
//             }`}
//           >
//             <item.icon className="w-5 h-5" />
//             <span className="text-xs font-medium">{item.name.split(' ')[0]}</span>
//           </a>
//         ))}
//       </nav>
      
//       {/* Menu Button */}
//       <button className="text-gray-500 hover:text-white transition duration-200 p-3 rounded-full hover:bg-gray-700">
//         <Menu className="w-5 h-5" />
//       </button>
//     </div>
//   );
// };
