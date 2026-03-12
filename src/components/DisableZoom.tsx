'use client';

import { useEffect } from 'react';

export default function DisableZoom() {
  useEffect(() => {
    const applyZoom = () => {
      if (window.innerWidth >= 1024) {
        document.documentElement.style.zoom = '0.7';
      } else {
        document.documentElement.style.zoom = '';
      }
    };

    const blockZoom = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '-' || e.key === '=' || e.key === '0')) {
        e.preventDefault();
      }
    };

    const blockWheelZoom = (e: WheelEvent) => {
      if (e.ctrlKey) {
        e.preventDefault();
      }
    };

    applyZoom();
    window.addEventListener('resize', applyZoom);
    document.addEventListener('keydown', blockZoom);
    document.addEventListener('wheel', blockWheelZoom, { passive: false });

    return () => {
      window.removeEventListener('resize', applyZoom);
      document.removeEventListener('keydown', blockZoom);
      document.removeEventListener('wheel', blockWheelZoom);
      document.documentElement.style.zoom = '';
    };
  }, []);

  return null;
}
