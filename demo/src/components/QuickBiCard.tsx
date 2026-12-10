import React from 'react';
import { HelpCircle, Link2, X } from 'lucide-react';
import { TrafficLight } from '../types/bi';

interface QuickBiCardProps {
  title: string;
  subtitle?: string;
  metricId?: string;
  onInspectMetric?: (metricId: string) => void;
  linkageLabel?: string | null;
  onClearLinkage?: () => void;
  status?: TrafficLight;
  statusText?: string;
  headerExtra?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const STATUS_STYLE: Record<TrafficLight, string> = {
  green: 'bg-qbi-greenBg text-qbi-green border-[#B7F0C4]',
  amber: 'bg-qbi-amberBg text-qbi-amber border-[#FFE1B3]',
  red: 'bg-qbi-redBg text-qbi-red border-[#FDC5BF]',
};

export const QuickBiCard: React.FC<QuickBiCardProps> = ({
  title,
  subtitle,
  metricId,
  onInspectMetric,
  linkageLabel,
  onClearLinkage,
  status,
  statusText,
  headerExtra,
  children,
  className = '',
}) => {
  return (
    <div
      className={`bg-white border border-qbi-border rounded-lg shadow-qbi-card hover:shadow-qbi-card-hover transition-shadow duration-200 flex flex-col ${className}`}
    >
      <div className="px-4 py-3 border-b border-[#F0F2F5] flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <h3 className="text-[14px] font-semibold text-qbi-dark leading-snug truncate">
              {title}
            </h3>
            {metricId && onInspectMetric && (
              <button
                type="button"
                onClick={() => onInspectMetric(metricId)}
                title="查看指标口径与 Quick BI 计算逻辑"
                className="text-qbi-muted hover:text-qbi-primary transition-colors p-0.5 rounded"
              >
                <HelpCircle className="w-3.5 h-3.5" />
              </button>
            )}
            {linkageLabel && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-qbi-primaryLight text-qbi-primary border border-[#C6DBFF]">
                <Link2 className="w-3 h-3" />
                {linkageLabel}
                {onClearLinkage && (
                  <button
                    type="button"
                    onClick={onClearLinkage}
                    className="hover:bg-blue-200/60 rounded-full p-0.5"
                    title="取消局部联动"
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                )}
              </span>
            )}
            {status && statusText && (
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border ${STATUS_STYLE[status]}`}
              >
                {statusText}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-[11.5px] text-qbi-muted mt-0.5 leading-tight">{subtitle}</p>
          )}
        </div>
        {headerExtra && <div className="shrink-0 flex items-center gap-2">{headerExtra}</div>}
      </div>
      <div className="p-4 flex-1 min-h-0">{children}</div>
    </div>
  );
};
