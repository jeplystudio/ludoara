import { useState, useEffect } from 'react';

export function useDimensions() {
  const [dimensions, setDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
    isPortrait: window.innerHeight > window.innerWidth,
    isSmallScreen: window.innerWidth < 380,
    isLargeScreen: window.innerWidth > 1024,
    aspectRatio: window.innerWidth / window.innerHeight
  });

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
        isPortrait: window.innerHeight > window.innerWidth,
        isSmallScreen: window.innerWidth < 380,
        isLargeScreen: window.innerWidth > 1024,
        aspectRatio: window.innerWidth / window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return dimensions;
}
