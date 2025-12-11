import React, { useRef, useState, useEffect } from "react";
import "./RightPanel.css";
import BreakdownCard from "../BreakdownCard/BreakdownCard";

function toPascalCase(str) {
  if (!str) return "";
  return str
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function RightPanel({ breakdownData }) {
  const [panelWidth, setPanelWidth] = useState(550); // initial width
  const [resizing, setResizing] = useState(false);
  const panelRef = useRef(null);

  // Handle drag events
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!resizing) return;
      const newWidth = window.innerWidth - e.clientX; // distance from right edge
      if (newWidth > 250 && newWidth < window.innerWidth * 0.8) {
        setPanelWidth(newWidth);
      }
    };

    const handleMouseUp = () => setResizing(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [resizing]);

  return (
    <div
      ref={panelRef}
      className="right-panel"
      style={{ width: `${panelWidth}px` }}
    >
      <div
        className="resize-handle"
        onMouseDown={() => setResizing(true)}
        title="Drag to resize"
      />
      <div className="right-panel-content">
        {(!breakdownData || breakdownData.length === 0) ? (
          <p style={{ color: "#999", textAlign: "center" }}>No breakdown data available</p>
        ) : (
          [...breakdownData]
            .sort((a, b) => a.items.length - b.items.length) 
            .map((category, index) => (
            <BreakdownCard
              key={index}
              title={toPascalCase(category.title)}
              items={category.items}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default RightPanel;
