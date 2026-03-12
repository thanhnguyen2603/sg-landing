'use client';

import { useState, useEffect } from 'react';

interface TimeLeft {
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ hours: 23, minutes: 59, seconds: 59 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Set end time to 24 hours from now
    const endTime = new Date().getTime() + 24 * 60 * 60 * 1000;
    
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const distance = endTime - now;
      
      if (distance > 0) {
        setTimeLeft({
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number): string => {
    return num.toString().padStart(2, '0');
  };

  if (!mounted) {
    return (
      <div className="flex items-center justify-center gap-2 md:gap-3">
        {['00', '00', '00'].map((time, index) => (
          <div key={index} className="flex items-center">
            <div className="bg-[#538c75] text-white px-3 py-2 md:px-4 md:py-3 rounded-lg min-w-[50px] md:min-w-[60px] text-center">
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
    { value: timeLeft.hours, label: 'Giờ' },
    { value: timeLeft.minutes, label: 'Phút' },
    { value: timeLeft.seconds, label: 'Giây' }
  ];

  return (
    <div className="flex items-center justify-center">
      {timeUnits.map((unit, index) => (
        <div key={unit.label} className="flex items-center">
          <div className="bg-gradient-to-br from-[#538c75] to-[#3d6b58] text-white px-3 py-2 md:px-4 md:py-3 rounded-lg min-w-[50px] md:min-w-[60px] text-center shadow-lg">
            <span className="text-xl md:text-2xl font-bold tabular-nums block">
              {formatNumber(unit.value)}
            </span>
          </div>
          {index < timeUnits.length - 1 && (
            <span className="text-[#538c75] text-xl md:text-2xl font-bold mx-1 md:mx-2">:</span>
          )}
        </div>
      ))}
    </div>
  );
}
