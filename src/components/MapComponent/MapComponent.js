import React, { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import "./MapComponent.css";

const MAPBOX_TOKEN =
  "pk.eyJ1IjoicmF2aXRhYWRpMiIsImEiOiJjbTY4emdwZHcwNjVvMmpzZTE5MmY4cmZ6In0.foHg5a0_rCynxXDq0xJG-g";

export default function MapComponent({ mapPoints, loading }) {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    mapboxgl.accessToken = MAPBOX_TOKEN;

    if (mapRef.current) {
      try {
        mapRef.current.remove();
      } catch (err) {
        console.warn("Map already removed:", err.message);
      }
      mapRef.current = null;
    }

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/dark-v11",
      center: [mapPoints[0]?.lng || 78, mapPoints[0]?.lat || 22],
      zoom: 10,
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

      map.addSource("assets", { type: "geojson", data: geojson });

      map.addLayer({
        id: "asset-points",
        type: "circle",
        source: "assets",
        paint: {
          "circle-radius": 3,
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

        // let imageUrl = null;
        // if (props.frame_test) {
        //   imageUrl = `https://tlviz.s3.ap-south-1.amazonaws.com/SeekRight/${props.frame_test}`;
        // } else if (props.image_path) {
        //   imageUrl = `https://tlviz.s3.ap-south-1.amazonaws.com/SeekRight/${props.image_path}`;
        // }
  const imageUrl = props.image_url || null; // <-- use this for all cases

        let html = `<div class="map-tooltip">`;

        // Image on top
        if (imageUrl) {
          html += `
            <div class="tooltip-image-container">
              <img src="${imageUrl}" alt="asset" class="tooltip-image" />
            </div>
          `;
        }

        // Data below image
        html += `<div class="tooltip-data">`;
        for (let key in props) {
          if (!["lat", "lng", "geometry", "frame_test", "image_path"].includes(key) && props[key] != null) {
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

    mapRef.current = map;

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
    </div>
  );
}
