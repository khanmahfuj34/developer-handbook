import { useEffect, useState } from 'react';

export function useReadingProgress(resetKey) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100)));
      setProgress(pct);
    };

    const rafUpdate = () => requestAnimationFrame(update);
    update();
    window.addEventListener('scroll', rafUpdate, { passive: true });
    window.addEventListener('resize', rafUpdate, { passive: true });

    const timer = setTimeout(update, 180);
    return () => {
      window.removeEventListener('scroll', rafUpdate);
      window.removeEventListener('resize', rafUpdate);
      clearTimeout(timer);
    };
  }, [resetKey]);

  return progress;
}
