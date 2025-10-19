import React from 'react';

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md',
  disabled = false,
  className = '',
  urduText,
  ...props 
}) => {
  const getButtonClass = () => {
    const baseClass = 'btn';
    const variantClass = `btn-${variant}`;
    const sizeClass = size === 'lg' ? 'btn-lg' : size === 'sm' ? 'btn-sm' : '';
    const fullWidth = className.includes('btn-full') ? 'btn-full' : '';
    
    return `${baseClass} ${variantClass} ${sizeClass} ${fullWidth} ${className}`.trim();
  };

  return (
    <button
      className={getButtonClass()}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      <div className="flex flex-col items-center">
        <span>{children}</span>
        {urduText && (
          <span className="urdu-text">{urduText}</span>
        )}
      </div>
    </button>
  );
};

export default Button;