import { useEffect, useState } from "react";
import { settingsAPI } from "../../services/api";

export default function TopBar() {
  const [workStatus, setWorkStatus] = useState(true);

  useEffect(() => {
    let active = true;
    settingsAPI
      .getWorkStatus()
      .then(({ data }) => {
        if (active) setWorkStatus(Boolean(data?.workStatus));
      })
      .catch((error) => {
        console.error("Could not load availability status:", error);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="hero-topbar">
      <div className="availability-label">
        <span className={`availability-dot ${workStatus ? "is-available" : ""}`} />
        <span>{workStatus ? "Available for opportunities" : "Currently unavailable"}</span>
      </div>
      <p className="hero-tagline">
        Turning Ideas into Secure &amp; Scalable Solutions
        <span aria-hidden="true">//</span>
      </p>
    </div>
  );
}
