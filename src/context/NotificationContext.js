import { createContext,useState } from 'react';

const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const [notification, setNotification] = useState(null);

  const showSuccess = (message) => {
    setNotification({ type: 'success', message });
    removeAfterDelay();
  };

  const showError = (message) => {
    setNotification({ type: 'error', message });
    removeAfterDelay();
  };

  const removeAfterDelay = () => {
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <NotificationContext.Provider
      value={{ notification, showSuccess, showError }}
    >
      {children}
      {notification && (
        <div
          style={{
            position: 'fixed',
            top: '15px',
            right: '15px',
            padding: '12px',
            background: notification.type === 'success' ? 'green' : 'red',
            color: 'white',
            borderRadius: '6px',
            zIndex: 9999,
          }}
        >
          {notification.message}
        </div>
      )}
    </NotificationContext.Provider>
  );
}
