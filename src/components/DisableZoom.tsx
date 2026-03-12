'use client';

import { useEffect } from 'react';

export default function DisableZoom() {
  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      // Block Ctrl/Cmd + (+, -, 0) for zoom
      if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '-' || e.key === '=' || e.key === '0')) {
        e.preventDefault();
      }
    };

    const handleWheel = (e: WheelEvent) => {
      // Block Ctrl + scroll wheel zoom
      if (e.ctrlKey) {
        e.preventDefault();
      }
    };

    document.addEventListener('keydown', handleKeydown);
    document.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      document.removeEventListener('keydown', handleKeydown);
      document.removeEventListener('wheel', handleWheel);
    };
  }, []);

  return null;
}
