'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

const GlobalContext = createContext(null);

const GlobalProvider = ({ children }) => {
  const { data: session } = useSession();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const fetchCount = async () => {
      if (!session?.user) {
        setUnreadCount(0);
        return;
      }

      try {
        const res = await fetch('/api/messages/unread');
        const data = await res.json();
        if (!cancelled) setUnreadCount(data.count || 0);
      } catch {
        if (!cancelled) setUnreadCount(0);
      }
    };

    fetchCount();

    return () => {
      cancelled = true;
    };
  }, [session]);

  return (
    <GlobalContext.Provider value={{ unreadCount, setUnreadCount }}>
      {children}
    </GlobalContext.Provider>
  );
};

export { GlobalContext, GlobalProvider };

export function useGlobalContext() {
  return useContext(GlobalContext);
}
