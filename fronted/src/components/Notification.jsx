import React, { useEffect } from 'react';

const NotificationComponent = ({ message, type, onClose }) => {
  // Auto-dismiss notification after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  // Accura brand alert classes based on type
  const alertClass = type === 'success' ? 'alert-accura-success' : 'alert-accura-danger';
  const icon = type === 'success' ? '✅' : '⚠️';

  return (
    <div className="notification-overlay">
      <div className="notification-backdrop" onClick={onClose}></div>
      <div className={`notification-modal alert ${alertClass} alert-dismissible fade show`} role="alert">
        <span className="me-2">{icon}</span>
        <strong>{type === 'success' ? 'Success!' : 'Error!'}</strong> {message}
        <button 
          type="button" 
          className="btn-close btn-close-white" 
          aria-label="Close"
          onClick={onClose}
        ></button>
      </div>
    </div>
  );
};

export default NotificationComponent;