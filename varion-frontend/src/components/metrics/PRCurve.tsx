import React, { useState, useRef, useMemo } from 'react';
import * as d3 from 'd3';

interface PRCurveProps {
  threshold: number; // 0.1 to 0.9
  onThresholdChange: (val: number) => void;
}

export const PRCurve: React.FC<PRCurveProps> = ({ threshold, onThresholdChange }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hoveredPoint, setHoveredPoint] = useState<{ p: number; r: number; t: number; x: number; y: number } | null>(null);

  const width = 440;
  const height = 240;
  const margin = { top: 20, right: 25, bottom: 35, left: 45 };

  // Generate conceptual PR curve points (qualitative)
  const curveData = useMemo(() => {
    const points: { recall: number; precision: number; threshold: number }[] = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      // High threshold => higher precision, lower recall
      const recall = 1 - Math.pow(t, 1.4);
      const precision = 0.88 + 0.11 * Math.pow(t, 0.6);
      points.push({ recall, precision, threshold: t });
    }
    return points.sort((a, b) => a.recall - b.recall);
  }, []);

  const xScale = useMemo(() => {
    return d3.scaleLinear().domain([0, 1]).range([margin.left, width - margin.right]);
  }, [width, margin.left, margin.right]);

  const yScale = useMemo(() => {
    return d3.scaleLinear().domain([0.8, 1.0]).range([height - margin.bottom, margin.top]);
  }, [height, margin.bottom, margin.top]);

  const lineGenerator = useMemo(() => {
    return d3.line<{ recall: number; precision: number }>()
      .x(d => xScale(d.recall))
      .y(d => yScale(d.precision))
      .curve(d3.curveMonotoneX);
  }, [xScale, yScale]);

  const pathD = lineGenerator(curveData) || '';

  // Calculate current threshold point
  const currentRecall = 1 - Math.pow(threshold, 1.4);
  const currentPrecision = 0.88 + 0.11 * Math.pow(threshold, 0.6);
  const currentX = xScale(currentRecall);
  const currentY = yScale(currentPrecision);

  return (
    <div className="w-full flex flex-col font-mono text-xs select-none">
      <div className="relative">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible"
        >
          {/* Subtle Gridlines */}
          {[0.85, 0.90, 0.95, 1.0].map((val, idx) => (
            <line
              key={idx}
              x1={margin.left}
              x2={width - margin.right}
              y1={yScale(val)}
              y2={yScale(val)}
              strokeDasharray="2 3"
              className="stroke-slate-200 dark:stroke-slate-800"
            />
          ))}

          {/* Area fill under curve */}
          <path
            d={`${pathD} L ${xScale(1)} ${height - margin.bottom} L ${xScale(0)} ${height - margin.bottom} Z`}
            fill="#0EA5E9"
            fillOpacity="0.08"
          />

          {/* The PR Curve Line */}
          <path
            d={pathD}
            fill="none"
            stroke="#0EA5E9"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* X and Y Axes */}
          <line
            x1={margin.left}
            x2={width - margin.right}
            y1={height - margin.bottom}
            y2={height - margin.bottom}
            className="stroke-slate-300 dark:stroke-slate-700"
          />
          <line
            x1={margin.left}
            x2={margin.left}
            y1={margin.top}
            y2={height - margin.bottom}
            className="stroke-slate-300 dark:stroke-slate-700"
          />

          {/* X Axis Labels (Recall) */}
          {[0, 0.25, 0.5, 0.75, 1.0].map((val, idx) => (
            <text
              key={idx}
              x={xScale(val)}
              y={height - margin.bottom + 16}
              textAnchor="middle"
              className="fill-slate-500 dark:fill-slate-400 font-mono text-[9px]"
            >
              {val}
            </text>
          ))}

          {/* Y Axis Labels (Precision) */}
          {[0.8, 0.9, 1.0].map((val, idx) => (
            <text
              key={idx}
              x={margin.left - 8}
              y={yScale(val) + 3}
              textAnchor="end"
              className="fill-slate-500 dark:fill-slate-400 font-mono text-[9px]"
            >
              {val}
            </text>
          ))}

          {/* Draggable Active Threshold Point */}
          <circle
            cx={currentX}
            cy={currentY}
            r="6"
            fill="#EF4444"
            stroke="#FFFFFF"
            strokeWidth="2"
            className="cursor-pointer shadow-md"
          />

          <line
            x1={currentX}
            x2={currentX}
            y1={currentY}
            y2={height - margin.bottom}
            stroke="#EF4444"
            strokeDasharray="2 2"
            opacity="0.6"
          />
        </svg>

        {/* Axis Labels */}
        <div className="flex justify-between items-center text-[10px] text-slate-500 dark:text-slate-400 pt-1">
          <span>Precision (y)</span>
          <span>Recall (x)</span>
        </div>
      </div>

      {/* Threshold Slider Control */}
      <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
        <div className="flex justify-between items-center text-[11px]">
          <span className="text-slate-600 dark:text-slate-400">Qualitative Decision Threshold:</span>
          <span className="text-sky-600 dark:text-sky-300 font-bold">{threshold.toFixed(2)}</span>
        </div>
        <input
          type="range"
          min="0.1"
          max="0.9"
          step="0.05"
          value={threshold}
          onChange={(e) => onThresholdChange(parseFloat(e.target.value))}
          className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
        />
        <div className="flex justify-between text-[9px] text-slate-500 dark:text-slate-400">
          <span>Lower Threshold (Higher Recall)</span>
          <span>Higher Threshold (Higher Precision)</span>
        </div>
      </div>
    </div>
  );
};
