import { useEffect, useState } from "react";

const Time = () => {
  const [time, setTime] = useState(
    new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  );
  const [day, setDay] = useState(
    new Date().toLocaleDateString("en-IN", {
      weekday: "long",
      month: "long",
      day: "numeric",
    }),
  );
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    }, 1000 * 60);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="flex flex-col md:flex-row gap-4 md:gap-6 justify-center items-center">
      <img
        src={`cat.webp`}
        alt="profile"
        className="size-24 md:size-24 rounded-full object-cover bg-accent-purple shadow-accent-pink shadow-md ring-2 ring-border-soft hover:animate-spin transition-animate duration-300 ease-in-out"
      />
      <div className="flex flex-col justify-center items-center gap-2">
        <div className="text-4xl md:text-6xl tracking-tight font-bold text-glow uppercase">
          {time}
        </div>
        <div className="text-base md:text-lg text-accent-pink">{day}</div>
      </div>
    </div>
  );
};

export default Time;
