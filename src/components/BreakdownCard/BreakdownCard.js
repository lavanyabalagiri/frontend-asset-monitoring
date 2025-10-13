import React from 'react';
import './BreakdownCard.css';

function BreakdownCard({ title, items }) {
  return (
    <div className="breakdown-card">
      <h4>{title}</h4>
      {items.map((i, idx) => (
        <div key={idx} className="bar-row">
          <span>{i.name}</span>
          <div className="bar">
            <div
              className="progress"
              style={{ width: `${(i.done / i.total) * 100}%` }}
            />
          </div>
          <small>{i.done}/{i.total}</small>
        </div>
      ))}
    </div>
  );
}

export default BreakdownCard;
