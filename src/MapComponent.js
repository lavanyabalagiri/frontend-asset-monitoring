// import React, { useEffect, useState } from 'react';
// import { DeckGL } from '@deck.gl/react';
// import { ScatterplotLayer } from '@deck.gl/layers';
// import Map from 'react-map-gl/mapbox';

// const MAPBOX_TOKEN = "pk.eyJ1IjoicmF2aXRhYWRpMiIsImEiOiJjbTY4emdwZHcwNjVvMmpzZTE5MmY4cmZ6In0.foHg5a0_rCynxXDq0xJG-g";

// const INITIAL_VIEW_STATE = {
//   longitude: 0,
//   latitude: 0,
//   zoom: 1.5,
//   pitch: 0,
//   bearing: 0
// };

// function MapComponent() {
//   const [data, setData] = useState([]);
//   const [hoverInfo, setHoverInfo] = useState(null);

//   useEffect(() => {
//     fetch('/Riyadh_Master.geojson')
//       .then(response => response.json())
//       .then(json => {
//         const features = json.features || [];
//         const formatted = features.map(f => ({
//           position: [f.geometry.coordinates[0], f.geometry.coordinates[1]],
//           properties: f.properties
//         }));
//         setData(formatted);
//       });
//   }, []);

//   const layers = [
//     new ScatterplotLayer({
//       id: 'scatter',
//       data,
//       getPosition: d => d.position,
//       getFillColor: [100, 50, 500],
//       getRadius: 100,
//       radiusPixels: 1,
//       pickable: true,
//       onHover: info => setHoverInfo(info)
//     })
//   ];

//   return (
//     <div style={{ position: 'relative', width: '100%', height: '100%' }}>
//       <DeckGL
//         initialViewState={INITIAL_VIEW_STATE}
//         controller={true}
//         layers={layers}
//         style={{ width: '100%', height: '100%' }}
//       >
//         <Map
//           mapboxAccessToken={MAPBOX_TOKEN}
//           mapStyle="mapbox://styles/mapbox/light-v10"
//         />
//       </DeckGL>

//       {hoverInfo && hoverInfo.object && (
//         <div
//           style={{
//             position: 'absolute',
//             zIndex: 1,
//             pointerEvents: 'none',
//             left: hoverInfo.x,
//             top: hoverInfo.y,
//             background: 'white',
//             padding: '5px',
//             borderRadius: '4px',
//             fontSize: '12px',
//             boxShadow: '0 2px 6px rgba(0,0,0,0.3)'
//           }}
//         >
//           <div><b>asset_id:</b> {hoverInfo.object.properties.asset_id}</div>
//           <div><b>asset_name:</b> {hoverInfo.object.properties.asset_name}</div>
//           <div><b>asset_type:</b> {hoverInfo.object.properties.asset_type}</div>
//           <div><b>direction:</b> {hoverInfo.object.properties.direction}</div>
//           <div><b>latitude:</b> {hoverInfo.object.properties.latitude}</div>
//           <div><b>longitude:</b> {hoverInfo.object.properties.longitude}</div>
//           <div><b>lhs_rhs:</b> {hoverInfo.object.properties.lhs_rhs}</div>
//           <div><b>region:</b> {hoverInfo.object.properties.region}</div>
//           <div><b>contract:</b> {hoverInfo.object.properties.contract}</div>
//           <div><b>id:</b> {hoverInfo.object.properties.id}</div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default MapComponent;
