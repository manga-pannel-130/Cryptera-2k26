import React, { useEffect, useState } from 'react';
import ErrorBoundary from './ErrorBoundary';

type Props = {
  sceneUrl: string;
  className?: string;
};

export default function SafeSpline({ sceneUrl, className }: Props) {
  const [status, setStatus] = useState<'idle' | 'checking' | 'ok' | 'fail' | 'importing' | 'ready'>('idle');
  const [SplineComp, setSplineComp] = useState<any>(null);

  useEffect(() => {
    let mounted = true;
    const checkAndLoad = async () => {
      setStatus('checking');
      try {
        const res = await fetch(sceneUrl, { method: 'GET' });
        if (!mounted) return;
        if (!res.ok) {
          setStatus('fail');
          // eslint-disable-next-line no-console
          console.warn('Spline scene fetch failed with status', res.status);
          return;
        }

        setStatus('importing');
        // Dynamically import the package (Vite alias will point this to the ESM build)
        // @ts-ignore - package has limited type exports; runtime import is sufficient
        const mod = await import('@splinetool/react-spline');
        if (!mounted) return;
        const Spline = mod && (mod.default || mod);
        setSplineComp(() => Spline);
        setStatus('ready');
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('SafeSpline load error:', err);
        setStatus('fail');
      }
    };
    checkAndLoad();
    return () => { mounted = false; };
  }, [sceneUrl]);

  if (status === 'checking' || status === 'importing' || status === 'idle') {
    return <div className={className ?? ''} style={{ minHeight: 360 }}>Loading 3D scene…</div>;
  }

  if (status === 'fail' || !SplineComp) {
    return (
      <div className={className ?? ''} style={{ minHeight: 360, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: '#cbd5e1' }}>
          3D preview unavailable — please make the scene public or check network access.
        </div>
      </div>
    );
  }

  const Spline = SplineComp;

  return (
    <ErrorBoundary fallback={<div style={{ minHeight: 360 }}>3D preview failed to render.</div>}>
      <div className={className ?? ''} style={{ width: '100%', height: '100%' }}>
        <React.Suspense fallback={<div style={{ minHeight: 360 }}>Starting 3D engine…</div>}>
          <Spline scene={sceneUrl} />
        </React.Suspense>
      </div>
    </ErrorBoundary>
  );
}
