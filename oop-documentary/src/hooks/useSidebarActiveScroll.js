import { useEffect } from 'react';

export function useSidebarActiveScroll({
  containerRef,
  activeChapterKey,
  isDesktopExpanded,
  isMobileDrawerOpen,
  topOffset = 12,
}) {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const container = containerRef?.current;
    if (!container || !activeChapterKey) return undefined;

    const isMobile = window.matchMedia('(max-width: 960px)').matches;
    if (isMobile ? !isMobileDrawerOpen : !isDesktopExpanded) {
      return undefined;
    }

    let cancelled = false;
    let timerId = null;
    let raf1 = null;
    let raf2 = null;

    const cancelPendingScroll = () => {
      cancelled = true;
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
      if (raf1 !== null) {
        window.cancelAnimationFrame(raf1);
        raf1 = null;
      }
      if (raf2 !== null) {
        window.cancelAnimationFrame(raf2);
        raf2 = null;
      }
    };

    const listenerOpts = { passive: true, once: true };
    container.addEventListener('wheel', cancelPendingScroll, listenerOpts);
    container.addEventListener('touchstart', cancelPendingScroll, listenerOpts);
    container.addEventListener('pointerdown', cancelPendingScroll, listenerOpts);

    const alignActiveChapter = () => {
      if (cancelled) return;
      if (!container.clientHeight) return;
      if (window.getComputedStyle(container).display === 'none') return;

      const activeEl = container.querySelector('[data-chapter-active="true"]');
      if (!activeEl) return;

      const containerRect = container.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();
      const rawTop = container.scrollTop + (activeRect.top - containerRect.top) - topOffset;
      const maxScrollTop = Math.max(0, container.scrollHeight - container.clientHeight);
      const targetTop = Math.max(0, Math.min(rawTop, maxScrollTop));

      if (Math.abs(container.scrollTop - targetTop) < 2) return;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const behavior = prefersReduced ? 'auto' : 'smooth';

      if (typeof container.scrollTo === 'function') {
        container.scrollTo({ top: targetTop, behavior });
      } else {
        container.scrollTop = targetTop;
      }
    };

    const scheduleAfterPaint = () => {
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(alignActiveChapter);
      });
    };

    if (isMobile) {
      timerId = window.setTimeout(scheduleAfterPaint, 120);
    } else {
      scheduleAfterPaint();
    }

    return () => {
      cancelPendingScroll();
      container.removeEventListener('wheel', cancelPendingScroll);
      container.removeEventListener('touchstart', cancelPendingScroll);
      container.removeEventListener('pointerdown', cancelPendingScroll);
    };
  }, [containerRef, activeChapterKey, isDesktopExpanded, isMobileDrawerOpen, topOffset]);
}
