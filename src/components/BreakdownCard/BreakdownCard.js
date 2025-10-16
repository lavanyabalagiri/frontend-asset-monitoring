import React from 'react';
import './BreakdownCard.css';

function BreakdownCard({ title, items }) {
  return (
    <div className="breakdown-card">
      <h4>{title}</h4>
      {items.map((item, index) => {
        const hasDone = item.done !== null && item.done !== 0;
        const hasTotal = item.total !== null && item.total !== 0;

        let displayValue = '';
        if (hasDone && hasTotal) {
          displayValue = `${item.done} / ${item.total}`;
        } else if (hasDone) {
          displayValue = `${item.done}`;
        } else if (hasTotal) {
          displayValue = `${item.total}`;
        }

        // Calculate bar width safely
        const progressPercent =
          hasDone && hasTotal ? Math.min((item.done / item.total) * 100, 100) : 0;

        return (
          <div className="bar-row" key={index}>
            <span className="item-name">{item.name}</span>
            <div className="bar">
              <div className="progress" style={{ width: `${progressPercent}%` }}></div>
            </div>
            <span className="item-values">{displayValue || '-'}</span>
          </div>
        );
      })}
    </div>
  );
}

export default BreakdownCard;
