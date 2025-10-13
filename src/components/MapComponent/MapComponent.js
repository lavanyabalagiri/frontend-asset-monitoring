import React, { useState } from "react";
import DeckGL from "@deck.gl/react";
import { Map } from "react-map-gl";
import { ScatterplotLayer } from "@deck.gl/layers";
import "./MapComponent.css";

const MAPBOX_TOKEN = "your_actual_token_here";

const MapComponent = () => {
  const [viewState, setViewState] = useState({
    longitude: 77.5946, // Bengaluru
    latitude: 12.9716,
    zoom: 10,
    pitch: 0,
    bearing: 0,
  });

  const layers = [
    new ScatterplotLayer({
      id: "points",
      data: [{ position: [77.5946, 12.9716], size: 100 }],
      getPosition: (d) => d.position,
      getFillColor: [255, 0, 0],
      getRadius: (d) => d.size,
    }),
  ];

  return (
    <div className="map-container">
      <DeckGL
        initialViewState={viewState}
        controller={true}
        layers={layers}
      >
        <Map
          reuseMaps
          mapStyle="mapbox://styles/mapbox/streets-v12"
          mapboxAccessToken={MAPBOX_TOKEN}
          className="mapbox-map"
        />
      </DeckGL>
    </div>
  );
};

export default MapComponent;
