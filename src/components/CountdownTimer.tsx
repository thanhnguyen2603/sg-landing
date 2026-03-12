'use client';

import { useState, useEffect, useRef } from 'react';

interface TimeLeft {
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ hours: 23, minutes: 59, seconds: 59 });
  const [mounted, setMounted] = useState(false);
  const prevTimeRef = useRef<TimeLeft>({ hours: 23, minutes: 59, seconds: 59 });

  useEffect(() => {
    setMounted(true);

    const endTime = new Date().getTime() + 24 * 60 * 60 * 1000;

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const distance = endTime - now;

      if (distance > 0) {
        const newTime = {
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        };
        prevTimeRef.current = timeLeft;
        setTimeLeft(newTime);
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatNumber = (num: number): string => {
    return num.toString().padStart(2, '0');
  };

  if (!mounted) {
    return (
      <div className="flex items-center justify-center gap-2 md:gap-3">
        {['00', '00', '00'].map((time, index) => (
          <div key={index} className="flex items-center">
            <div className="bg-gradient-to-br from-[#538c75] to-[#3d6b58] text-white px-3 py-2 md:px-4 md:py-3 rounded-lg min-w-[50px] md:min-w-[60px] text-center shadow-lg">
              <span className="text-xl md:text-2xl font-bold tabular-nums">{time}</span>
            </div>
            {index < 2 && (
              <span className="text-[#538c75] text-xl md:text-2xl font-bold mx-1 md:mx-2">:</span>
            )}
          </div>
        ))}
      </div>
    );
  }

  const timeUnits = [
    { value: timeLeft.hours, prev: prevTimeRef.current.hours, label: 'Giờ' },
    { value: timeLeft.minutes, prev: prevTimeRef.current.minutes, label: 'Phút' },
    { value: timeLeft.seconds, prev: prevTimeRef.current.seconds, label: 'Giây' }
  ];

  return (
    <div className="flex items-center justify-center">
      {timeUnits.map((unit, index) => (
        <div key={unit.label} className="flex items-center">
          <div className="countdown-flip bg-gradient-to-br from-[#538c75] to-[#3d6b58] text-white px-3 py-2 md:px-4 md:py-3 rounded-lg min-w-[50px] md:min-w-[60px] text-center shadow-lg relative overflow-hidden">
            <span
              key={unit.value}
              className="text-xl md:text-2xl font-bold tabular-nums block flip-digit"
            >
              {formatNumber(unit.value)}
            </span>
            <div className="absolute inset-x-0 top-1/2 h-px bg-black/10" />
          </div>
          {index < timeUnits.length - 1 && (
            <span className="text-[#538c75] text-xl md:text-2xl font-bold mx-1 md:mx-2 animate-pulse">:</span>
          )}
        </div>
      ))}
    </div>
  );
}
