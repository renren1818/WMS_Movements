// NotificationContext.tsx
import { createContext, useContext, useState } from "react";

interface NotificationContextType {
  anyDoorHasNotification: number;
  setAnyDoorHasNotification: (value: number) => void;
  anyQueueHasNotification: number;
  setAnyQueueHasNotification: (value: number) => void;
  anyMovementHasNotification: number;
  setAnyMovementHasNotification: (value: number) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider = ({ children }: { children: React.ReactNode }) => {
  const [anyDoorHasNotification, setAnyDoorHasNotification] = useState(0);
  const [anyQueueHasNotification, setAnyQueueHasNotification] = useState(0);
  const [anyMovementHasNotification, setAnyMovementHasNotification] = useState(0);

  return (
    <NotificationContext.Provider
      value={{
        anyDoorHasNotification,
        setAnyDoorHasNotification,
        anyQueueHasNotification,
        setAnyQueueHasNotification,
        anyMovementHasNotification,
        setAnyMovementHasNotification
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotificationContext = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error("useNotificationContext must be used within NotificationProvider");
  return context;
};
