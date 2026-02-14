'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

const UnreadMessageCount = () => {
  const { data: session } = useSession();
  const [count, setCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const fetchCount = async () => {
      if (!session) {
        setCount(0);
        return;
      }

      try {
        const res = await fetch('/api/messages/unread');
        const data = await res.json();
        if (!cancelled) setCount(data.count || 0);
      } catch {
        if (!cancelled) setCount(0);
      }
    };

    fetchCount();

    return () => {
      cancelled = true;
    };
  }, [session]);

  if (!session || count === 0) return null;

  return (
    <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-6 h-6 text-xs font-bold leading-none text-white bg-red-500 rounded-full">
      {count}
    </span>
  );
};

export default UnreadMessageCount;
