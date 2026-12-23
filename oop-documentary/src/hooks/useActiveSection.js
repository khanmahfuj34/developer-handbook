import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds, resetKey) {
  const [activeId, setActiveId] = useState(sectionIds[0] || '');

  useEffect(() => {
    if (!sectionIds.length) return;
    setActiveId(sectionIds[0]);

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const visibleMap = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleMap.set(entry.target.id, {
            isIntersecting: entry.isIntersecting,
            ratio: entry.intersectionRatio,
            top: entry.boundingClientRect.top,
          });
        });

        // Pick the topmost visible section
        let bestId = null;
        let bestTop = Infinity;
        for (const id of sectionIds) {
          const info = visibleMap.get(id);
          if (info && info.isIntersecting && info.top < bestTop) {
            bestTop = info.top;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: '-92px 0px -55% 0px',
        threshold: [0, 0.15, 0.4],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [sectionIds.join('|'), resetKey]);

  return activeId;
}
