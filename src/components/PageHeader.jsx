import React from 'react';
import './PageHeader.css';

const PageHeader = ({ title, description, children }) => {
  return (
    <div className="page-header">
      <div className="page-header-content">
        <h1 className="page-title">{title}</h1>
        {description && <p className="page-description">{description}</p>}
      </div>
      <div className="page-header-actions">
        {children}
      </div>
    </div>
  );
};

export default PageHeader;
