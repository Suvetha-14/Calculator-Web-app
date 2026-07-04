import React from 'react';

const Display = ({ display, isDegree, onToggleDegree }) => {
  return (
    <div className="display-section">
      <div className="display-header">
        <div className="display-label">Result</div>
        <button className="deg-btn" onClick={onToggleDegree} title="Toggle DEG/RAD">
          {isDegree ? 'DEG' : 'RAD'}
        </button>
      </div>
      <div className="display-result">{display}</div>
    </div>
  );
};

export default Display;
