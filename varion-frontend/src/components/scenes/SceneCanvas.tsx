import React, { Suspense, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useInView } from '../../hooks/useInView';
import { Scene2DFallback } from './Scene2DFallback';
import { SeverityLevel } from '../../content/projectFacts';

interface SceneCanvasProps {
  sceneType: 'topology' | 'traffic' | 'drift' | 'pipeline';
  children: React.ReactNode;
  activeFilter?: SeverityLevel | 'ALL';
  selectedAlertId?: string | null;
  onSelectNode?: (alertId: string) => void;
  descriptionText: string;
  statusText: string;
}

class WebGLErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.warn('[VARION WebGL Fallback Active]', error.message);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export const SceneCanvas: React.FC<SceneCanvasProps> = ({
  sceneType,
  children,
  activeFilter = 'ALL',
  selectedAlertId,
  onSelectNode,
  descriptionText,
  statusText
}) => {
  const { isReducedMotion } = useReducedMotion();
  const { ref, isInView } = useInView();
  const [prefer2D, setPrefer2D] = useState(true);

  const fallback2D = (
    <Scene2DFallback
      sceneType={sceneType}
      activeFilter={activeFilter}
      selectedAlertId={selectedAlertId}
      onSelectNode={onSelectNode}
    />
  );

  return (
    <div 
      ref={ref} 
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        background: 'radial-gradient(circle at 50% 45%, #0d1a36 0%, #071024 55%, #030712 100%)'
      }}
    >
      {/* 3D Scene Viewport */}
      <div className="relative flex-1 w-full min-h-[300px]">
        {isReducedMotion || prefer2D ? (
          fallback2D
        ) : (
          <WebGLErrorBoundary fallback={fallback2D}>
            {isInView ? (
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center font-mono text-xs text-slate-500">
                    <span>Loading visualization...</span>
                  </div>
                }
              >
                {children}
              </Suspense>
            ) : (
              <div className="w-full h-full flex items-center justify-center font-mono text-xs text-slate-600">
                [Paused]
              </div>
            )}
          </WebGLErrorBoundary>
        )}
      </div>

      {/* Clean Bottom Caption Strip */}
      <div className="px-5 py-2.5 bg-[#090E1A] border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 font-sans text-xs text-slate-300">
        <span className="truncate max-w-[70%] text-slate-400">
          {descriptionText}
        </span>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-cyan-400 font-medium">
            {statusText}
          </span>
          <button
            onClick={() => setPrefer2D(!prefer2D)}
            className="px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 font-sans transition-colors"
          >
            {prefer2D ? 'Switch to 3D View' : 'Switch to 2D Topology'}
          </button>
        </div>
      </div>
    </div>
  );
};
