"use client"; 
import { createContext, useContext, useState } from "react";

const AnimationContext = createContext<{ hasAnimated: boolean; setHasAnimated: (value: boolean) => void } | undefined>(undefined);

export const AnimationProvider = ({ children }: { children: React.ReactNode }) => {
  const [hasAnimated, setHasAnimated] = useState(false);
  
  return (
    <AnimationContext.Provider value={{ hasAnimated, setHasAnimated }}>
      {children}
    </AnimationContext.Provider>
  );
};

export const useAnimation = () => {
  const context = useContext(AnimationContext);
  if (!context) {
    throw new Error("useAnimation must be used within an AnimationProvider");
  }
  return context;
};
