import React from 'react';

const Toggle = ({ 
  enabled, 
  onChange, 
  label, 
  urduLabel,
  className = '' 
}) => {
  return (
    <div className={`flex items-center justify-between mb-4 ${className}`}>
      <div className="flex flex-col">
        {label && <span className="font-medium text-primary">{label}</span>}
        {urduLabel && <span className="urdu-text">{urduLabel}</span>}
      </div>
      <label className="toggle">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => onChange(e.target.checked)}
          className="toggle-input"
        />
        <span className="toggle-slider"></span>
      </label>
    </div>
  );
};

export default Toggle;