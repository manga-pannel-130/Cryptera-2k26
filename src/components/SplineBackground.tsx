import { useState, useEffect } from 'react';

interface SplineBackgroundProps {
  scene: string;
}

export default function SplineBackground({ scene }: SplineBackgroundProps) {
  const [Spline, setSpline] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Dynamically import Spline only when component mounts
    const loadSpline = async () => {
      try {
        const splineModule = await import('@splinetool/react-spline');
        setSpline(() => splineModule.default);
        setIsLoading(false);
      } catch (err) {
        console.error('Failed to load Spline:', err);
        setError('3D background could not load');
        setIsLoading(false);
      }
    };

    loadSpline();
  }, []);

  if (error) {
    // Fallback gradient background
    return (
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: `
            radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(79, 172, 254, 0.2) 0%, transparent 50%)
          `,
          zIndex: 0,
        }}
      />
    );
  }

  if (isLoading || !Spline) {
    return (
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%)',
          zIndex: 0,
        }}
      />
    );
  }

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
      <Spline scene={scene} style={{ width: '100%', height: '100%' }} />
    </div>
  );
}
