import React from 'react';

const Input = ({ 
  label, 
  urduLabel,
  type = 'text', 
  value, 
  onChange, 
  placeholder,
  className = '',
  ...props 
}) => {
  return (
    <div className="mb-4">
      {(label || urduLabel) && (
        <label className="input-label">
          <div className="flex flex-col">
            {label && <span>{label}</span>}
            {urduLabel && <span className="urdu-text">{urduLabel}</span>}
          </div>
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`input ${className}`}
        {...props}
      />
    </div>
  );
};

export default Input;