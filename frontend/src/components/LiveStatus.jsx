import { useEffect, useState } from "react";

export default function LiveStatus({ lastSync }) {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="live-status">
      <span className="live-pulse" />
      <span className="live-label">Live</span>
      <span className="live-divider">·</span>
      <span className="live-clock">
        {time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
      </span>
      {lastSync && (
        <>
          <span className="live-divider">·</span>
          <span className="live-sync">Synced {lastSync}</span>
        </>
      )}
    </div>
  );
}
