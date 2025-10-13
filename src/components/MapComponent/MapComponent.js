import React, { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "./MapComponent.css";

const MAPBOX_TOKEN =
  "pk.eyJ1IjoicmF2aXRhYWRpMiIsImEiOiJjbTY4emdwZHcwNjVvMmpzZTE5MmY4cmZ6In0.foHg5a0_rCynxXDq0xJG-g";

export default function MapComponent() {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    mapboxgl.accessToken = MAPBOX_TOKEN;

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/dark-v11",
      center: [45.87, 20.92],
      zoom: 6,
      // Enable smooth transitions
      pitchWithRotate: false,
      dragRotate: false,
      scrollZoom: true,
      interactive: true,
      antialias: true,
    });

    map.addControl(new mapboxgl.NavigationControl(), "top-right");

    map.on("load", async () => {
      try {
        const res = await fetch(`${process.env.PUBLIC_URL}/Riyadh_Master.geojson`);
        if (!res.ok) throw new Error("GeoJSON not found");
        const geojson = await res.json();

        console.log("Loaded features:", geojson.features.length);

        // Add source with clustering for performance
        map.addSource("assets", {
          type: "geojson",
          data: geojson,
          cluster: true,
          clusterMaxZoom: 14, // max zoom to cluster points
          clusterRadius: 50, // cluster radius in pixels
        });

        // Cluster circles
        map.addLayer({
          id: "clusters",
          type: "circle",
          source: "assets",
          filter: ["has", "point_count"],
          paint: {
            "circle-color": "grey",
            "circle-radius": ["step", ["get", "point_count"], 10, 100, 15, 750, 20],
            "circle-opacity": 0.6,
          },
        });

        // Cluster count labels
        map.addLayer({
          id: "cluster-count",
          type: "symbol",
          source: "assets",
          filter: ["has", "point_count"],
          layout: {
            "text-field": "{point_count_abbreviated}",
            "text-font": ["DIN Offc Pro Medium", "Arial Unicode MS Bold"],
            "text-size": 12,
          },
        });

        // Individual points
        map.addLayer({
          id: "asset-points",
          type: "circle",
          source: "assets",
          filter: ["!", ["has", "point_count"]],
          paint: {
            "circle-radius": 3,
            "circle-color": "grey",
            "circle-stroke-width": 0.5,
            "circle-stroke-color": "white",
            "circle-opacity": 0.8,
          },
        });

        // Fit map to all points
        const bounds = new mapboxgl.LngLatBounds();
        geojson.features.forEach((f) => bounds.extend(f.geometry.coordinates));
        map.fitBounds(bounds, { padding: 60, linear: true, duration: 1500 });

        // Hover popup
        const popup = new mapboxgl.Popup({ closeButton: false, closeOnClick: false });

        map.on("mouseenter", "asset-points", (e) => {
          map.getCanvas().style.cursor = "pointer";
          const { coordinates } = e.features[0].geometry;
          const p = e.features[0].properties;

          // Display all required properties
          popup
            .setLngLat(coordinates)
            .setHTML(`
              <b>${p.asset_name}</b> (ID: ${p.asset_id})<br/>
              Type: ${p.asset_type}<br/>
              Direction: ${p.direction}<br/>
              Lat: ${p.latitude}, Lng: ${p.longitude}<br/>
              LHS/RHS: ${p.lhs_rhs}<br/>
              Unique ID: ${p.id}
            `)
            .addTo(map);
        });

        map.on("mouseleave", "asset-points", () => {
          map.getCanvas().style.cursor = "";
          popup.remove();
        });

        // Optional: Smooth zoom transitions
        map.scrollZoom.enable({ smooth: true });
        map.boxZoom.enable();
      } catch (err) {
        console.error("Error loading GeoJSON:", err);
      }
    });

    mapRef.current = map;

    return () => map.remove();
  }, []);

  return <div ref={mapContainer} className="map-container"></div>;
}
