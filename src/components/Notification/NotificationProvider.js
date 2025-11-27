import React, { createContext, useState, useContext } from "react";

const NotificationContext = createContext();

export const useNotification = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [message, setMessage] = useState(null);
  const [type, setType] = useState("info"); // "error", "success"

  const showMessage = (msg, msgType = "error") => {
    setMessage(msg);
    setType(msgType);
    setTimeout(() => setMessage(null), 3000);
  };

  return (
    <NotificationContext.Provider value={{ message, showMessage, type }}>
      {children}
      {message && (
        <div style={{
          position: "fixed",
          top: 20,
          right: 20,
          background: type === "error" ? "red" : "green",
          color: "#fff",
          padding: "10px 20px",
          borderRadius: "5px",
          zIndex: 1000
        }}>
          {message}
        </div>
      )}
    </NotificationContext.Provider>
  );
};
