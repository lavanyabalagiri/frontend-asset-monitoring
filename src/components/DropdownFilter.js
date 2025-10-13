// import React, { useState } from 'react';
// import { ChevronDown } from 'lucide-react';

// // Reusable component for the header dropdown filters
// const DropdownFilter = ({ label, icon: Icon, options, onSelect }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const dummyOptions = options || ['Option 1', 'Option 2', 'Option 3'];

//   const handleSelect = (opt) => {
//     console.log('Selected:', opt);
//     if (onSelect) {
//       onSelect(opt);
//     }
//     setIsOpen(false);
//   };

//   return (
//     <div className="relative inline-block text-left z-20">
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="inline-flex justify-center items-center w-full px-4 py-2 text-sm font-medium text-gray-200 bg-gray-700/50 rounded-lg hover:bg-gray-700/70 transition duration-150 shadow-md"
//       >
//         <Icon className="w-4 h-4 mr-2" />
//         {label}
//         <ChevronDown className="-mr-1 ml-2 h-4 w-4" />
//       </button>

//       {isOpen && (
//         <div className="absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-gray-800 ring-1 ring-black ring-opacity-5 focus:outline-none">
//           <div className="py-1">
//             {dummyOptions.map(opt => (
//               <a
//                 key={opt}
//                 href="#"
//                 className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700"
//                 onClick={(e) => { e.preventDefault(); handleSelect(opt); }}
//               >
//                 {opt}
//               </a>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default DropdownFilter;
