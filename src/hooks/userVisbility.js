// src/hooks/usePageVisibility.js
import { useEffect, useState } from 'react';

export function usePageVisibility() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleVisibilityChange = () => {
      // document.hidden is true when the tab is switched or minimized
      setIsVisible(!document.hidden); 
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    
    // Cleanup function to remove the event listener when the component unmounts
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  return isVisible;
}