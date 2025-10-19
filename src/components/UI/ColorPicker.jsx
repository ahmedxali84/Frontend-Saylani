import React from 'react';
import { checkContrast } from '../../utils/themeUtils';

const ColorPicker = ({ 
  label, 
  urduLabel,
  value, 
  onChange, 
  contrastColor,
  className = '' 
}) => {
  const contrast = contrastColor ? checkContrast(value, contrastColor) : null;

  return (
    <div className={`color-picker-container ${className}`}>
      <div className="flex flex-col">
        <span className="font-medium text-primary">{label}</span>
        {urduLabel && <span className="urdu-text">{urduLabel}</span>}
      </div>
      
      <div className="color-inputs">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="color-preview"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="color-text-input"
          placeholder="#000000"
        />
      </div>
      
      {contrast && (
        <div className={`text-sm px-2 py-1 rounded ${contrast.passesAA ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          Contrast: {contrast.ratio}:1 {contrast.passesAA ? '✓' : '✗'}
        </div>
      )}
    </div>
  );
};

export default ColorPicker;