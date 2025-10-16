import React from 'react';
import './RightPanel.css';
import BreakdownCard from '../BreakdownCard/BreakdownCard';

function toPascalCase(str) {
  if (!str) return '';
  return str
    .toLowerCase()
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function RightPanel({ breakdownData }) {
  if (!breakdownData || breakdownData.length === 0) {
    return (
      <div className="right-panel">
        <p style={{ color: '#999', textAlign: 'center' }}>No breakdown data available</p>
      </div>
    );
  }

  return (
    <div className="right-panel">
      <div className="right-panel-content">
        {breakdownData.map((category, index) => (
          <BreakdownCard
            key={index}
            title={toPascalCase(category.title)}
            items={category.items.map(item => ({
              name: item.name,
              done: item.done,
              total: item.total
            }))}
          />
        ))}
      </div>
    </div>
  );
}

export default RightPanel;
