import React from 'react';
import { HelpCircle, TrendingDown, TrendingUp } from 'lucide-react';
import { TrafficLight } from '../types/bi';

interface KpiCardProps {
  title: string;
  value: string;
  unit?: string;
  metricId: string;
  onInspectMetric: (metricId: string) => void;
  deltaLabel: string;
  deltaValue: string;
  isPositiveGood?: boolean;
  isPositive?: boolean;
  subLabel?: string;
  status: TrafficLight;
  statusText: string;
  progressPercent?: number;
}

const DOT_STYLE: Record<TrafficLight, string> = {
  green: 'bg-qbi-green',
  amber: 'bg-qbi-amber',
  red: 'bg-qbi-red',
};

const BADGE_STYLE: Record<TrafficLight, string> = {
  green: 'bg-qbi-greenBg text-qbi-green',
  amber: 'bg-qbi-amberBg text-qbi-amber',
  red: 'bg-qbi-redBg text-qbi-red',
};

export const KpiCard: React.FC<KpiCardProps> = ({
  title,
  value,
  unit,
  metricId,
  onInspectMetric,
  deltaLabel,
  deltaValue,
  isPositiveGood = true,
  isPositive = true,
  subLabel,
  status,
  statusText,
  progressPercent,
}) => {
  const goodTrend = isPositiveGood ? isPositive : !isPositive;

  return (
    <div className="bg-white border border-qbi-border rounded-lg p-3.5 shadow-qbi-card hover:shadow-qbi-card-hover transition-all duration-200 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-1">
        <div className="flex items-center gap-1 min-w-0">
          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${DOT_STYLE[status]}`} />
          <span className="text-[12.5px] font-medium text-qbi-text truncate">{title}</span>
        </div>
        <button
          type="button"
          onClick={() => onInspectMetric(metricId)}
          title="透视指标口径与公式"
          className="text-qbi-muted hover:text-qbi-primary transition-colors p-0.5 rounded shrink-0"
        >
          <HelpCircle className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="mt-2 flex items-baseline gap-1.5">
        <span className="text-[22px] font-bold text-qbi-dark tabular-nums tracking-tight leading-none">
          {value}
        </span>
        {unit && <span className="text-[12px] text-qbi-muted font-medium">{unit}</span>}
      </div>

      {typeof progressPercent === 'number' && (
        <div className="mt-2.5 w-full bg-[#F0F2F5] h-1.5 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              status === 'green'
                ? 'bg-qbi-primary'
                : status === 'amber'
                ? 'bg-qbi-amber'
                : 'bg-qbi-red'
            }`}
            style={{ width: `${Math.min(100, Math.max(4, progressPercent))}%` }}
          />
        </div>
      )}

      <div className="mt-2.5 pt-2 border-t border-[#F4F6F9] flex items-center justify-between gap-1 text-[11.5px]">
        <div className="flex items-center gap-1 min-w-0 truncate">
          <span className="text-qbi-muted">{deltaLabel}</span>
          <span
            className={`inline-flex items-center gap-0.5 font-semibold tabular-nums ${
              goodTrend ? 'text-qbi-green' : 'text-qbi-red'
            }`}
          >
            {isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            {deltaValue}
          </span>
        </div>
        <span className={`px-1.5 py-0.5 rounded text-[10.5px] font-medium shrink-0 ${BADGE_STYLE[status]}`}>
          {statusText}
        </span>
      </div>
      {subLabel && <div className="mt-1 text-[11px] text-qbi-muted truncate">{subLabel}</div>}
    </div>
  );
};
