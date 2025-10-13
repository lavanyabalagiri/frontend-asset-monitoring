import React from 'react';
import './RightPanel.css';
import BreakdownCard from '../BreakdownCard/BreakdownCard';

function RightPanel() {
  return (
    <div className="right-panel">
      <BreakdownCard
        title="Electrical Breakdown"
        items={[
          { name: 'DB Box', done: 5, total: 35 },
          { name: 'ECB (SOS)', done: 21, total: 84 }
        ]}
      />
      <BreakdownCard
        title="Maintenance Breakdown"
        items={[
          { name: 'Hectometer Stone', done: 12, total: 305 },
          { name: 'Kilometer Stone', done: 19, total: 141 },
          { name: 'Signboard Caution Board', done: 43, total: 210 },
          { name: 'Signboard Gantry Board', done: 2, total: 21 }
        ]}
      />
    </div>
  );
}

export default RightPanel;
