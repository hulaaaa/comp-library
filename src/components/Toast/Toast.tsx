import React, { useEffect, useState, useCallback } from 'react';
import './Toast.css';
import { AiOutlineClose } from 'react-icons/ai';

type ToastProps = {
  message: string;
  type?: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
  onClose: () => void;
  showCloseButton?: boolean;
};



export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'info',
  duration = 3000,
  onClose,
  showCloseButton = true,
}) => {
  const [isClosing, setIsClosing] = useState(false);
  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => onClose(), 500);
  }, [onClose]);


  useEffect(() => {
    if (duration === 0) return;
    const timer = setTimeout(() => handleClose(), duration);
    
    return () => clearTimeout(timer);
  }, [duration, handleClose]);

  const classNames = `toast toast-${type} ${isClosing ? 'fade-out' : 'slide-in'}`;

  return (
    <div className={classNames} role="alert">
      <span className="toast-message">{message}</span>
      {showCloseButton && (
        <button
          className="toast-close-btn"
          onClick={handleClose}
          aria-label="Close"
        >
            <AiOutlineClose/>
        </button>
      )}
    </div>
  );
};