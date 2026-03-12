'use client';

import { useEffect } from 'react';

export default function DisableZoom() {
  useEffect(() => {
    const applyZoom = () => {
      if (window.innerWidth >= 1024) {
        document.documentElement.style.zoom = '0.8';
      } else {
        document.documentElement.style.zoom = '1';
      }
    };

    applyZoom();
    window.addEventListener('resize', applyZoom);

    return () => {
      window.removeEventListener('resize', applyZoom);
      document.documentElement.style.zoom = '1';
    };
  }, []);

  return null;
}
