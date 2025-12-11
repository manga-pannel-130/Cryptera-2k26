import React, { useEffect, useState } from 'react';
import ErrorBoundary from './ErrorBoundary';

type Props = {
  sceneUrl: string;
  className?: string;
};

export default function SafeSplineV2({ sceneUrl, className }: Props) {
  const [status, setStatus] = useState<'idle' | 'checking' | 'importing' | 'ready' | 'fail'>('idle');
  const [SplineComp, setSplineComp] = useState<any>(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setStatus('checking');
      try {
        // First try a local copy in /public
        const localPath = '/scene.splinecode';
        let res = await fetch(localPath, { method: 'HEAD' });
        let usedUrl = sceneUrl;
        if (res && res.ok) {
          usedUrl = localPath;
        } else {
          // fallback to remote
          res = await fetch(sceneUrl, { method: 'GET' });
          if (!res || !res.ok) {
            setStatus('fail');
            console.warn('Spline scene fetch failed with status', res?.status);
            return;
          }
        }

        setStatus('importing');
        // import package (Vite alias should point to ESM build)
        // @ts-ignore
        const mod = await import('@splinetool/react-spline');
        if (!mounted) return;
        const Spline = mod && (mod.default || mod);
        setSplineComp(() => Spline);
        // set the scene prop to the working URL
        // (we'll render with usedUrl below)
        (Spline as any).__preferredSceneUrl = usedUrl;
        setStatus('ready');
      } catch (err) {
        console.error('SafeSplineV2 load error:', err);
        setStatus('fail');
      }
    };
    load();
    return () => { mounted = false; };
  }, [sceneUrl]);

  if (status === 'checking' || status === 'importing' || status === 'idle') {
    return <div className={className ?? ''} style={{ minHeight: 360 }}>Loading 3D scene…</div>;
  }

  if (status === 'fail' || !SplineComp) {
    const sceneHost = typeof window !== 'undefined' ? new URL(sceneUrl, window.location.href).hostname : sceneUrl;
    return (
      <div className={className ?? ''} style={{ minHeight: 360, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 18 }}>
        <div style={{ color: '#cbd5e1', maxWidth: 720 }}>
          <h3 style={{ marginTop: 0 }}>3D preview unavailable</h3>
          <p>The 3D scene could not be loaded from <strong>{sceneHost}</strong> (likely private or blocked).</p>
          <p>Two easy options to restore the 3D model on the site:</p>
          <ol>
            <li>Make the scene public in the Spline editor (Share / Publish). After publishing, reload the page and the scene should render.</li>
            <li>Host the scene file locally in this project: download the <code>scene.splinecode</code> file and place it in the project's <code>public/</code> folder as <code>public/scene.splinecode</code>. Then update the component to use <code>/scene.splinecode</code> (or restart the dev server).</li>
          </ol>

          <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
            <a href={sceneUrl.replace('/scene.splinecode', '')} target="_blank" rel="noreferrer" style={{ padding: '8px 12px', background: '#334155', color: '#fff', borderRadius: 8, textDecoration: 'none' }}>Open scene in Spline</a>
            <button
              onClick={() => {
                const instructions = '# place scene in public/ and rebuild\\n# example:\\n# curl -o public/scene.splinecode ' + sceneUrl + ' \\n# npm run build && npm run dev';
                navigator.clipboard?.writeText(instructions).then(() => {
                  console.log('Local hosting instructions copied to clipboard');
                });
              }}
              style={{ padding: '8px 12px', background: '#10b981', color: '#fff', border: 'none', borderRadius: 8 }}
            >Copy local-host instructions</button>
          </div>

          <details style={{ marginTop: 12, color: '#94a3b8' }}>
            <summary style={{ cursor: 'pointer' }}>Manual commands (for terminal)</summary>
            <pre style={{ background: '#0f172a', color: '#e2e8f0', padding: 12, borderRadius: 6, marginTop: 8, overflowX: 'auto' }}>
              { '# download (works if scene is public)\n' + 'curl -sS -o public/scene.splinecode ' + sceneUrl + '\n# rebuild\nnpm run build\nnpm run dev\n' }
            </pre>
          </details>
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
