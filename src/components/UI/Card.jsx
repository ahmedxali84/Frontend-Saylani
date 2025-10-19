import React from 'react';

const Card = ({ children, className = '', hover = false, ...props }) => {
  const cardClass = `card ${hover ? 'card-hover' : ''} ${className}`;
  
  return (
    <div className={cardClass} {...props}>
      {children}
    </div>
  );
};

export default Card;