import { createContext, useContext, useState } from "react";

const NotificationContext = createContext(null);

const MOCK_NOTIFICATIONS = [
  { id: 1, title: "Weather Alert", message: "Heavy rain expected in Pune tomorrow.", time: "2 hours ago", read: false, type: "weather" },
  { id: 2, title: "Market Update", message: "Tomato prices rose 12% in APMC Pune.", time: "4 hours ago", read: false, type: "market" },
  { id: 3, title: "New Message", message: "Expert Dr. Sharma replied to your query.", time: "1 day ago", read: true, type: "message" },
  { id: 4, title: "Scheme Alert", message: "PM Kisan next installment due in 7 days.", time: "2 days ago", read: true, type: "scheme" },
];

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <NotificationContext.Provider value={{ notifications, markAsRead, markAllAsRead, unreadCount }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  return useContext(NotificationContext);
}
