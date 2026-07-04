import React from 'react';

const History = ({ history, onClearHistory }) => {
  return (
    <div className="history-panel">
      <div className="history-header">
        <h3>History</h3>
        {history.length > 0 && (
          <button className="clear-history-btn" onClick={onClearHistory} title="Clear all history">
            🗑️
          </button>
        )}
      </div>

      <div className="history-list">
        {history.length === 0 ? (
          <div className="history-empty">No calculations</div>
        ) : (
          history.map((entry, index) => (
            <div key={index} className="history-item">
              <div className="history-expr">{entry.expression}</div>
              <div className="history-result">{entry.result}</div>
              <div className="history-time">{entry.timestamp}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default History;
