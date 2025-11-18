import React, { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import "./MapComponent.css";

const MAPBOX_TOKEN =
  "pk.eyJ1IjoicmF2aXRhYWRpMiIsImEiOiJjbTY4emdwZHcwNjVvMmpzZTE5MmY4cmZ6In0.foHg5a0_rCynxXDq0xJG-g";

export default function MapComponent({ mapPoints, loading }) {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);
  const geojsonRef = useRef(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    mapboxgl.accessToken = MAPBOX_TOKEN;

    // REMOVE OLD MAP
    if (mapRef.current) {
      try {
        mapRef.current.remove();
      } catch (err) {
        console.warn("Map already removed:", err.message);
      }
      mapRef.current = null;
    }
    const activeBtn = document.querySelector(".map-style-btn.active");
    const selectedStyle =
      activeBtn?.getAttribute("data-style") ||
      "mapbox://styles/mapbox/dark-v11";

    // CREATE MAP
    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: selectedStyle,
      center: [mapPoints[0]?.lng || 78, mapPoints[0]?.lat || 22],
      zoom: 10,
      minZoom: 4,
      maxZoom: 18,
      pitchWithRotate: false,
      dragRotate: false,
      scrollZoom: true,
      interactive: true,
      antialias: false,
    });

    map.addControl(new mapboxgl.NavigationControl(), "top-right");

    map.on("load", () => {
      if (!mapPoints || mapPoints.length === 0) return;

      const geojson = {
        type: "FeatureCollection",
        features: mapPoints.map((p) => ({
          type: "Feature",
          geometry: { type: "Point", coordinates: [p.lng, p.lat] },
          properties: { ...p },
        })),
      };

      geojsonRef.current = geojson;

      map.addSource("assets", { type: "geojson", data: geojson });

      map.addLayer({
        id: "asset-points",
        type: "circle",
        source: "assets",
        paint: {
          "circle-radius": 5,
          "circle-color": "grey",
          "circle-stroke-width": 0.2,
          "circle-stroke-color": "#fff",
        },
      });

      const popup = new mapboxgl.Popup({
        closeButton: true,
        closeOnClick: true,
        maxWidth: "400px",
      });

      map.on("click", "asset-points", (e) => {
        const feature = e.features[0];
        const props = feature.properties;
        const imageUrl = props.image_url || null;

        let html = `<div class="map-tooltip">`;

        if (imageUrl) {
          html += `
            <div class="tooltip-image-container">
              <img src="${imageUrl}" class="tooltip-image" />
            </div>`;
        }

        html += `<div class="tooltip-data">`;
        for (let key in props) {
          if (!["lat", "lng", "geometry", "frame_test", "image_path"].includes(key)) {
            html += `<div><b>${key.replace(/_/g, " ")}:</b> ${props[key]}</div>`;
          }
        }
        html += `</div></div>`;

        popup.setLngLat(feature.geometry.coordinates).setHTML(html).addTo(map);

        // Zoom functionality for image
        const img = document.querySelector(".tooltip-image");
        if (img) {
          let scale = 1;
          img.style.cursor = "zoom-in";
          img.onclick = () => {
            scale = scale === 1 ? 2 : 1; // toggle zoom
            img.style.transform = `scale(${scale})`;
            img.style.transition = "transform 0.3s ease";
            img.style.cursor = scale === 1 ? "zoom-in" : "zoom-out";
          };
        }
      });

      map.on("mouseenter", "asset-points", () => {
        map.getCanvas().style.cursor = "pointer";
      });
      map.on("mouseleave", "asset-points", () => {
        map.getCanvas().style.cursor = "";
      });

      const bounds = new mapboxgl.LngLatBounds();
      geojson.features.forEach((f) => bounds.extend(f.geometry.coordinates));
      map.fitBounds(bounds, { padding: 60, duration: 1200 });
    });

    // SAVE MAP
    mapRef.current = map;

    setTimeout(() => {
      const buttons = document.querySelectorAll(".map-style-btn");

      buttons.forEach((btn) => {
        btn.onclick = () => {
          const style = btn.getAttribute("data-style");

          buttons.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");

          map.setStyle(style);

          map.once("styledata", () => {
            if (!map.getSource("assets")) {
              map.addSource("assets", {
                type: "geojson",
                data: geojsonRef.current,
              });

              map.addLayer({
                id: "asset-points",
                type: "circle",
                source: "assets",
                paint: {
                  "circle-radius": 5,
                  "circle-color": "red",
                  "circle-stroke-width": 0.2,
                  "circle-stroke-color": "#fff",
                },
              });
            }
          });
        };
      });
    }, 300);

    return () => {
      if (mapRef.current) {
        try {
          mapRef.current.remove();
        } catch (err) {
          console.warn("Map already removed:", err.message);
        }
      }
    };
  }, [mapPoints]);

  return (
    <div className="map-container">
      {loading && <div className="map-loader">Loading Map Data...</div>}
      <div ref={mapContainer} className="mapbox-map" />

      {/*  BOTTOM-LEFT SWITCHER  */}
      <div className="map-style-switcher">
        <button
          className="map-style-btn active"
          data-style="mapbox://styles/mapbox/dark-v11"
        >
          Dark
        </button>

        <button
          className="map-style-btn"
          data-style="mapbox://styles/mapbox/streets-v12"
        >
          Road
        </button>

        <button
          className="map-style-btn"
          data-style="mapbox://styles/mapbox/satellite-v9"
        >
          Satellite
        </button>

        <button
          className="map-style-btn"
          data-style="mapbox://styles/mapbox/outdoors-v12"
        >
          Terrain
        </button>
      </div>
    </div>
  );
}
