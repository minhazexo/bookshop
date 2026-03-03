import { useState, useEffect } from 'react';

interface CountdownTimerProps {
  endTime: string;
  className?: string;
}

interface TimeLeft {
  hours: number;
  minutes: number;
  seconds: number;
}

export function CountdownTimer({ endTime, className = '' }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ hours: 0, minutes: 0, seconds: 0 });
  
  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(endTime).getTime() - new Date().getTime();
      
      if (difference > 0) {
        return {
          hours: Math.floor(difference / (1000 * 60 * 60)),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      
      return { hours: 0, minutes: 0, seconds: 0 };
    };
    
    setTimeLeft(calculateTimeLeft());
    
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    
    return () => clearInterval(timer);
  }, [endTime]);
  
  const formatNumber = (num: number) => num.toString().padStart(2, '0');
  
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center gap-1">
        <div className="w-10 h-10 bg-white dark:bg-card rounded-lg flex items-center justify-center font-bold text-lg shadow-sm">
          {formatNumber(timeLeft.hours)}
        </div>
        <span className="text-sm font-medium">:</span>
        <div className="w-10 h-10 bg-white dark:bg-card rounded-lg flex items-center justify-center font-bold text-lg shadow-sm">
          {formatNumber(timeLeft.minutes)}
        </div>
        <span className="text-sm font-medium">:</span>
        <div className="w-10 h-10 bg-white dark:bg-card rounded-lg flex items-center justify-center font-bold text-lg shadow-sm">
          {formatNumber(timeLeft.seconds)}
        </div>
      </div>
    </div>
  );
}
