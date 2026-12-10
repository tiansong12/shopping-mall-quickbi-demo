import React, { useState } from 'react';
import { ArrowRight, BellRing, CheckCircle2, X } from 'lucide-react';
import { BusinessAlert, MallId, PageId } from '../types/bi';

interface AlertCenterDrawerProps {
  isOpen: boolean;
  alerts: BusinessAlert[];
  onClose: () => void;
  onNavigateAlert: (page: PageId, mallId: Exclude<MallId, 'ALL'>, tenantId?: string) => void;
}

export const AlertCenterDrawer: React.FC<AlertCenterDrawerProps> = ({
  isOpen,
  alerts,
  onClose,
  onNavigateAlert,
}) => {
  const [filterSeverity, setFilterSeverity] = useState<'ALL' | 'red' | 'amber'>('ALL');

  if (!isOpen) return null;

  const displayed = alerts.filter((a) =>
    filterSeverity === 'ALL' ? true : a.severity === filterSeverity
  );
  const redCount = alerts.filter((a) => a.severity === 'red').length;
  const amberCount = alerts.filter((a) => a.severity === 'amber').length;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/25 backdrop-blur-[1px]">
      <div className="w-full max-w-lg bg-white h-full shadow-2xl border-l border-qbi-border flex flex-col">
        <div className="px-5 py-4 border-b border-qbi-border flex items-center justify-between bg-[#FAFBFC]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-qbi-redBg text-qbi-red flex items-center justify-center">
              <BellRing className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-[15px] font-bold text-qbi-dark">Quick BI 经营风险监控预警中心</h2>
              <p className="text-[11.5px] text-qbi-muted">
                实时扫描租售比、账龄押金、租约到期与出租率红绿灯阈值
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-qbi-muted hover:bg-[#F2F3F5]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-3 border-b border-[#F0F2F5] flex items-center gap-2 bg-white">
          <button
            type="button"
            onClick={() => setFilterSeverity('ALL')}
            className={`px-3 py-1 rounded-full text-[12px] font-medium transition-colors ${
              filterSeverity === 'ALL'
                ? 'bg-qbi-dark text-white'
                : 'bg-[#F4F6F9] text-qbi-text hover:bg-[#E5E8EF]'
            }`}
          >
            全部预警 ({alerts.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterSeverity('red')}
            className={`px-3 py-1 rounded-full text-[12px] font-medium transition-colors ${
              filterSeverity === 'red'
                ? 'bg-qbi-red text-white'
                : 'bg-qbi-redBg text-qbi-red hover:opacity-85'
            }`}
          >
            红灯高危 ({redCount})
          </button>
          <button
            type="button"
            onClick={() => setFilterSeverity('amber')}
            className={`px-3 py-1 rounded-full text-[12px] font-medium transition-colors ${
              filterSeverity === 'amber'
                ? 'bg-qbi-amber text-white'
                : 'bg-qbi-amberBg text-qbi-amber hover:opacity-85'
            }`}
          >
            黄灯关注 ({amberCount})
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8FAFC]">
          {displayed.length === 0 ? (
            <div className="text-center py-12 text-qbi-muted">
              <CheckCircle2 className="w-10 h-10 text-qbi-green mx-auto mb-2" />
              <div className="text-[14px] font-medium text-qbi-dark">当前筛选范围内无异常预警</div>
              <div className="text-[12px] mt-1">所有监测指标均运行在健康阈值内</div>
            </div>
          ) : (
            displayed.map((alert) => (
              <div
                key={alert.id}
                className={`p-3.5 rounded-lg bg-white border shadow-sm transition-all hover:shadow-md ${
                  alert.severity === 'red' ? 'border-l-4 border-l-qbi-red border-qbi-border' : 'border-l-4 border-l-qbi-amber border-qbi-border'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10.5px] font-semibold ${
                        alert.severity === 'red'
                          ? 'bg-qbi-redBg text-qbi-red'
                          : 'bg-qbi-amberBg text-qbi-amber'
                      }`}
                    >
                      {alert.severity === 'red' ? 'P0 高危' : 'P1 关注'}
                    </span>
                    <span className="px-1.5 py-0.5 rounded text-[10.5px] font-medium bg-[#F2F3F5] text-qbi-text">
                      {alert.domain}
                    </span>
                    <span className="text-[11.5px] text-qbi-muted">{alert.mallName}</span>
                  </div>
                  <span className="text-[12px] font-bold tabular-nums text-qbi-dark shrink-0">
                    {alert.metricValue}
                  </span>
                </div>

                <h4 className="text-[13.5px] font-semibold text-qbi-dark mt-1.5">{alert.title}</h4>
                <p className="text-[12px] text-qbi-text mt-1 leading-relaxed">{alert.detail}</p>

                <div className="mt-2.5 pt-2 border-t border-[#F4F6F9] flex items-center justify-between gap-2">
                  <span className="text-[11.5px] text-qbi-primary font-medium truncate">
                    建议：{alert.actionSuggestion}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigateAlert(alert.targetPage, alert.mallId, alert.tenantId)}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-qbi-primary hover:text-qbi-primaryHover shrink-0"
                  >
                    穿透定位
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
