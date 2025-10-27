import React from 'react';
import { observer } from 'mobx-react-lite';
import { useInjection } from 'inversify-react';
import { SnackbarService } from '../../services/snackbar/snackbar-service';

export const Snackbar = observer(() => {
  const snackbarService = useInjection(SnackbarService);
  const { currentMessage, visible } = snackbarService;

  if (!visible || !currentMessage) {
    return null;
  }

  const getBackgroundColor = () => {
    switch (currentMessage.type) {
      case 'success':
        return 'bg-success-500';
      case 'error':
        return 'bg-error-500';
      case 'warning':
        return 'bg-warning-500';
      default:
        return 'bg-info-500';
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div
        className={`${getBackgroundColor()} text-white px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 ease-in-out`}
      >
        {currentMessage.message}
      </div>
    </div>
  );
}); 