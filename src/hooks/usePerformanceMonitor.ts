import { useEffect, useRef } from 'react';

interface PerformanceMetrics {
  fps: number;
  renderTime: number;
  memoryUsage?: number;
}

export const usePerformanceMonitor = (enabled = false) => {
  const metricsRef = useRef<PerformanceMetrics>({ fps: 60, renderTime: 0 });
  const frameCountRef = useRef(0);
  const lastTimeRef = useRef(performance.now());
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const measurePerformance = () => {
      const now = performance.now();
      frameCountRef.current++;

      // Calculate FPS every second
      if (now >= lastTimeRef.current + 1000) {
        metricsRef.current.fps = Math.round((frameCountRef.current * 1000) / (now - lastTimeRef.current));
        frameCountRef.current = 0;
        lastTimeRef.current = now;

        // Log metrics in development
        if (import.meta.env.DEV) {
          console.log('Performance Metrics:', {
            fps: metricsRef.current.fps,
            // @ts-expect-error - memory property might not exist
            memory: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : 'N/A',
          });
        }
      }

      rafIdRef.current = requestAnimationFrame(measurePerformance);
    };

    rafIdRef.current = requestAnimationFrame(measurePerformance);

    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [enabled]);

  return metricsRef.current;
};
