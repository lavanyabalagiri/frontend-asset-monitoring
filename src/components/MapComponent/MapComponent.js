import React, { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "./MapComponent.css";

const MAPBOX_TOKEN =
  "pk.eyJ1IjoicmF2aXRhYWRpMiIsImEiOiJjbTY4emdwZHcwNjVvMmpzZTE5MmY4cmZ6In0.foHg5a0_rCynxXDq0xJG-g";

export default function MapComponent({ mapPoints }) {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    mapboxgl.accessToken = MAPBOX_TOKEN;

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/dark-v11",
      center: [mapPoints[0]?.lng || 74, mapPoints[0]?.lat || 26], // fallback center
      zoom: 6,
      pitchWithRotate: false,
      dragRotate: false,
      scrollZoom: true,
      interactive: true,
      antialias: true,
    });

    map.addControl(new mapboxgl.NavigationControl(), "top-right");

    map.on("load", () => {
      if (!mapPoints || mapPoints.length === 0) return;

      // Add points as a GeoJSON source
      const geojson = {
        type: "FeatureCollection",
        features: mapPoints.map((p) => ({
          type: "Feature",
          geometry: { type: "Point", coordinates: [p.lng, p.lat] },
          properties: { asset: p.asset, anomaly_id: p.anomaly_id },
        })),
      };

      map.addSource("assets", { type: "geojson", data: geojson });

      map.addLayer({
        id: "asset-points",
        type: "circle",
        source: "assets",
        paint: {
          "circle-radius": 5,
          "circle-color": "grey",
          "circle-stroke-width": 0.5,
          "circle-stroke-color": "white",
        },
      });

      // Hover popup
      const popup = new mapboxgl.Popup({ closeButton: false, closeOnClick: false });

      map.on("mouseenter", "asset-points", (e) => {
        map.getCanvas().style.cursor = "pointer";
        const { coordinates } = e.features[0].geometry;
        const { asset, anomaly_id } = e.features[0].properties;

        popup
          .setLngLat(coordinates)
          .setHTML(`<b>${asset}</b><br/>Anomaly ID: ${anomaly_id}`)
          .addTo(map);
      });

      map.on("mouseleave", "asset-points", () => {
        map.getCanvas().style.cursor = "";
        popup.remove();
      });

      // Fit bounds to all points
      const bounds = new mapboxgl.LngLatBounds();
      geojson.features.forEach((f) => bounds.extend(f.geometry.coordinates));
      map.fitBounds(bounds, { padding: 60, duration: 1500 });
    });

    mapRef.current = map;

    return () => map.remove();
  }, [mapPoints]);

  return <div ref={mapContainer} className="map-container"></div>;
}
