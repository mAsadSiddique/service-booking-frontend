'use client';

import { useEffect, useRef } from 'react';
import { useUpdateEmployeeLocationMutation } from '@/services/location';

interface Props {
  employeeId: number;
  active: boolean;
}

export default function LocationPing({ employeeId, active }: Props) {
  const baseLatRef = useRef(31.5204 + Math.random() * 0.01);
  const baseLngRef = useRef(74.3587 + Math.random() * 0.01);
  const stepRef = useRef(0);
  const { mutate } = useUpdateEmployeeLocationMutation();

  useEffect(() => {
    if (!active) return;

    const ping = () => {
      stepRef.current += 1;
      const lat = baseLatRef.current + stepRef.current * 0.0003;
      const lng = baseLngRef.current + stepRef.current * 0.0002;
      mutate(
        { latitude: lat, longitude: lng },
        {
          onError: (err) => {
            console.error('Location ping failed:', err);
          },
        },
      );
    };

    ping();
    const interval = setInterval(ping, 5000);
    return () => clearInterval(interval);
  }, [active, employeeId, mutate]);

  return null;
}
