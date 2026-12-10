import React from 'react';
import { Database, Layers, Sparkles, X } from 'lucide-react';
import { METRIC_DICTIONARY } from '../data/metricDictionary';

interface MetricInspectorDrawerProps {
  metricId: string | null;
  onClose: () => void;
}

export const MetricInspectorDrawer: React.FC<MetricInspectorDrawerProps> = ({
  metricId,
  onClose,
}) => {
  if (!metricId) return null;
  const metric = METRIC_DICTIONARY[metricId];
  if (!metric) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/25 backdrop-blur-[1px]">
      <div className="w-full max-w-md bg-white h-full shadow-2xl border-l border-qbi-border flex flex-col">
        <div className="px-5 py-4 border-b border-qbi-border flex items-center justify-between bg-[#FAFBFC]">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-[11px] font-mono font-semibold bg-qbi-primaryLight text-qbi-primary rounded">
                {metric.id}
              </span>
              <span className="px-2 py-0.5 text-[11px] font-medium bg-[#F2F3F5] text-qbi-text rounded">
                {metric.domain}域
              </span>
            </div>
            <h2 className="text-[16px] font-bold text-qbi-dark mt-1.5">{metric.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-qbi-muted hover:bg-[#F2F3F5] hover:text-qbi-dark"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5 text-[13px]">
          <div>
            <h4 className="text-[12px] font-semibold text-qbi-muted uppercase tracking-wider mb-1.5">
              业务定义与管理意图
            </h4>
            <p className="text-qbi-dark leading-relaxed bg-[#F8FAFC] p-3 rounded-lg border border-[#EAEFF5]">
              {metric.definition}
            </p>
          </div>

          <div>
            <h4 className="text-[12px] font-semibold text-qbi-muted uppercase tracking-wider mb-1.5">
              精确计算公式（统一口径）
            </h4>
            <div className="bg-[#1D2129] text-[#F2F3F5] font-mono text-[12px] p-3.5 rounded-lg leading-relaxed">
              {metric.formula}
            </div>
            <div className="mt-1.5 text-[12px] text-qbi-muted">计量单位：{metric.unit}</div>
          </div>

          <div>
            <h4 className="text-[12px] font-semibold text-qbi-muted uppercase tracking-wider mb-2">
              红绿灯预警阈值标准
            </h4>
            <div className="space-y-2">
              <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-qbi-greenBg/70 border border-[#C2F0CC]">
                <span className="w-2 h-2 rounded-full bg-qbi-green mt-1.5 shrink-0" />
                <div>
                  <div className="text-[12px] font-semibold text-qbi-green">绿灯（健康达标）</div>
                  <div className="text-[12.5px] text-qbi-dark">{metric.thresholdGreen}</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-qbi-amberBg/70 border border-[#FFE1B3]">
                <span className="w-2 h-2 rounded-full bg-qbi-amber mt-1.5 shrink-0" />
                <div>
                  <div className="text-[12px] font-semibold text-qbi-amber">黄灯（关注承压）</div>
                  <div className="text-[12.5px] text-qbi-dark">{metric.thresholdAmber}</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-qbi-redBg/70 border border-[#FDC5BF]">
                <span className="w-2 h-2 rounded-full bg-qbi-red mt-1.5 shrink-0" />
                <div>
                  <div className="text-[12px] font-semibold text-qbi-red">红灯（异常预警）</div>
                  <div className="text-[12.5px] text-qbi-dark">{metric.thresholdRed}</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-[12px] font-semibold text-qbi-muted uppercase tracking-wider mb-2">
              支持下钻与交叉分析维度
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {metric.dimensions.map((dim) => (
                <span
                  key={dim}
                  className="px-2.5 py-1 rounded-md text-[12px] bg-[#F4F6F9] text-qbi-dark border border-qbi-border"
                >
                  {dim}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-qbi-border pt-4 space-y-3">
            <h4 className="text-[12px] font-semibold text-qbi-primary flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Quick BI 工程实施映射
            </h4>
            <div className="flex items-start gap-2.5 text-[12.5px]">
              <Database className="w-4 h-4 text-qbi-muted shrink-0 mt-0.5" />
              <div>
                <span className="text-qbi-muted">数仓 DWS 宽表：</span>
                <code className="px-1.5 py-0.5 rounded bg-[#F2F3F5] font-mono text-[11.5px] text-qbi-dark">
                  {metric.sourceTable}
                </code>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-[12.5px]">
              <Layers className="w-4 h-4 text-qbi-muted shrink-0 mt-0.5" />
              <div>
                <span className="text-qbi-muted">推荐可视化组件：</span>
                <span className="font-medium text-qbi-dark">{metric.quickBiComponent}</span>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-qbi-primaryLight/60 border border-[#D4E3FF] text-[12.5px] text-[#1D3975] leading-relaxed">
              <strong className="font-semibold">实施 Tip：</strong>
              {metric.quickBiTip}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
