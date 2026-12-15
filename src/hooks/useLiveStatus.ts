import { useEffect, useState } from 'react';
import { getLiveBusinessStatus, type LiveBusinessStatus } from '../utils/businessHours';
import type { UnitId } from '../data/ctAlvimData';

export function useLiveStatus(unit?: UnitId): LiveBusinessStatus {
  const [status, setStatus] = useState<LiveBusinessStatus>(() => getLiveBusinessStatus(new Date(), unit));

  useEffect(() => {
    const refresh = () => {
      setStatus(getLiveBusinessStatus(new Date(), unit));
    };

    refresh();
    const timer = window.setInterval(refresh, 30_000);
    return () => window.clearInterval(timer);
  }, [unit]);

  return status;
}
