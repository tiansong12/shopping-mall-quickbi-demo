import React, { useMemo } from 'react';
import { AlertTriangle, CalendarClock, ShieldAlert, Store, X } from 'lucide-react';
import type { EChartsOption } from 'echarts';
import { CATEGORY_BENCHMARK_SALES_PER_SQM, OCR_WARNING_LINE } from '../data/mallData';
import { HealthQuadrant, TenantRecord } from '../types/bi';
import { EChartBox } from './EChartBox';

interface TenantDetailDrawerProps {
  tenant: TenantRecord | null;
  onClose: () => void;
}

const QUADRANT_BADGE: Record<HealthQuadrant, string> = {
  明星商户: 'bg-qbi-greenBg text-qbi-green border-[#B7F0C4]',
  潜力培育: 'bg-qbi-primaryLight text-qbi-primary border-[#C6DBFF]',
  关注承压: 'bg-qbi-amberBg text-qbi-amber border-[#FFE1B3]',
  高危预警: 'bg-qbi-redBg text-qbi-red border-[#FDC5BF]',
};

const QUADRANT_ACTION: Record<HealthQuadrant, string[]> = {
  明星商户: [
    '设为重点保驾护航标杆品牌，在店庆与大促中倾斜主中庭资源位。',
    '合约到期前 180 天启动续签谈判，目标涨租或扩大铺位面积。',
    '持续监控提成触发点，联动会员发放中高客单满减券冲刺分成收益。',
  ],
  潜力培育: [
    '当前租售比可控但坪效低于业态均值，纳入营运重点帮扶池。',
    '排查楼层导视与动线可达性，结合小程序/小红书流量做精准导流。',
    '评估品牌货品结构与营业时段适配度，制定季度坪效爬坡目标。',
  ],
  关注承压: [
    '客流与坪效表现优秀但租金成本占比偏高（>18%），谨防到期流失。',
    '商管联合品牌督导复盘毛利结构与连带率，辅助提升客单价。',
    '续签评估可采用“保底租金微调 + 阶梯高提成”模式锁定长期合作。',
  ],
  高危预警: [
    '低坪效 + 高租售比双杀预警！立即由项目总牵头进行驻店经营诊断。',
    '联动财务严控应收账龄与押金覆盖率，防范突然撤铺或欠费坏账。',
    '招商同步启动同业态替补品牌储备（Shadow Leasing），准备主动调改。',
  ],
};

export const TenantDetailDrawer: React.FC<TenantDetailDrawerProps> = ({ tenant, onClose }) => {
  const trendOption: EChartsOption = useMemo(() => {
    if (!tenant) return {};
    return {
      grid: { top: 28, right: 16, bottom: 26, left: 42 },
      tooltip: {
        trigger: 'axis',
        formatter: '{b}: {c} 万元',
      },
      xAxis: {
        type: 'category',
        data: ['6月', '7月', '8月', '9月', '10月', '11月'],
        axisLine: { lineStyle: { color: '#E5E8EF' } },
        axisLabel: { color: '#4E5969', fontSize: 11 },
      },
      yAxis: {
        type: 'value',
        name: '万元',
        nameTextStyle: { color: '#86909C', fontSize: 11 },
        splitLine: { lineStyle: { color: '#F2F3F5' } },
        axisLabel: { color: '#86909C', fontSize: 11 },
      },
      series: [
        {
          type: 'bar',
          data: tenant.monthlyTrend,
          barWidth: 22,
          itemStyle: {
            color: tenant.healthQuadrant === '高危预警' ? '#F53F3F' : '#2E74FF',
            borderRadius: [4, 4, 0, 0],
          },
        },
        {
          type: 'line',
          data: tenant.monthlyTrend,
          smooth: true,
          symbolSize: 6,
          lineStyle: { color: '#00B42A', width: 2 },
          itemStyle: { color: '#00B42A' },
        },
      ],
    };
  }, [tenant]);

  if (!tenant) return null;

  const benchSalesPerSqm = CATEGORY_BENCHMARK_SALES_PER_SQM[tenant.category];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/25 backdrop-blur-[1px]">
      <div className="w-full max-w-lg bg-white h-full shadow-2xl border-l border-qbi-border flex flex-col">
        <div className="px-5 py-4 border-b border-qbi-border flex items-start justify-between bg-[#FAFBFC]">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-[#F2F3F5] text-qbi-dark">
                <Store className="w-3 h-3 text-qbi-primary" />
                {tenant.mallName} · {tenant.unitNo}
              </span>
              <span
                className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${
                  QUADRANT_BADGE[tenant.healthQuadrant]
                }`}
              >
                {tenant.healthQuadrant}
              </span>
            </div>
            <h2 className="text-[17px] font-bold text-qbi-dark mt-1.5">{tenant.brand}</h2>
            <p className="text-[12px] text-qbi-muted mt-0.5">
              {tenant.category} / {tenant.subCategory} · 计租面积 {tenant.area} ㎡ · {tenant.rentType}
              {tenant.commissionRate > 0 ? ` (${tenant.commissionRate}%)` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-qbi-muted hover:bg-[#F2F3F5] hover:text-qbi-dark"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-[13px]">
          {/* 核心指标四宫格 */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-qbi-border">
              <div className="text-[11.5px] text-qbi-muted">月销售坪效 vs 业态均值</div>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-[18px] font-bold tabular-nums text-qbi-dark">
                  {tenant.salesPerSqm.toLocaleString()}
                </span>
                <span className="text-[11px] text-qbi-muted">元/㎡</span>
              </div>
              <div className="mt-1 text-[11px] text-qbi-text">
                业态均值 {benchSalesPerSqm.toLocaleString()} 元/㎡（
                <span
                  className={
                    tenant.salesPerSqm >= benchSalesPerSqm ? 'text-qbi-green font-semibold' : 'text-qbi-red font-semibold'
                  }
                >
                  {tenant.salesPerSqm >= benchSalesPerSqm ? '达标' : '偏低'}
                </span>
                ）
              </div>
            </div>

            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-qbi-border">
              <div className="text-[11.5px] text-qbi-muted">综合租售比（警戒线 {OCR_WARNING_LINE}%）</div>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span
                  className={`text-[18px] font-bold tabular-nums ${
                    tenant.ocr > OCR_WARNING_LINE ? 'text-qbi-red' : 'text-qbi-dark'
                  }`}
                >
                  {tenant.ocr}%
                </span>
                <span className="text-[11px] text-qbi-muted">月租+物管 {(tenant.monthlyRent + tenant.monthlyMgmtFee).toFixed(1)}万</span>
              </div>
              <div className="mt-1 text-[11px] text-qbi-text">
                月销售额 {tenant.monthlySales} 万元 · 租金坪效 {tenant.rentPerSqm} 元/㎡
              </div>
            </div>
          </div>

          {/* 销售走势 */}
          <div className="p-3.5 rounded-lg border border-qbi-border bg-white">
            <div className="text-[13px] font-semibold text-qbi-dark mb-1">近 6 个月销售额走势</div>
            <EChartBox option={trendOption} height={190} />
          </div>

          {/* 租约与财务风险 */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg border border-qbi-border bg-white">
              <div className="flex items-center gap-1.5 text-[12px] font-semibold text-qbi-dark">
                <CalendarClock className="w-4 h-4 text-qbi-primary" />
                租约到期管控
              </div>
              <div className="mt-2 space-y-1 text-[12px]">
                <div className="flex justify-between">
                  <span className="text-qbi-muted">到期日期：</span>
                  <span className="font-medium tabular-nums">{tenant.leaseEndDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-qbi-muted">剩余天数：</span>
                  <span
                    className={`font-semibold tabular-nums ${
                      tenant.daysToExpire <= 90 ? 'text-qbi-red' : 'text-qbi-dark'
                    }`}
                  >
                    {tenant.daysToExpire} 天
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-qbi-muted">续签状态：</span>
                  <span className="font-medium">{tenant.renewalStatus}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-qbi-muted">预计涨跌幅：</span>
                  <span className={tenant.reversionRate >= 0 ? 'text-qbi-green font-semibold' : 'text-qbi-red font-semibold'}>
                    {tenant.reversionRate >= 0 ? `+${tenant.reversionRate}%` : `${tenant.reversionRate}%`}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-lg border border-qbi-border bg-white">
              <div className="flex items-center gap-1.5 text-[12px] font-semibold text-qbi-dark">
                <ShieldAlert className="w-4 h-4 text-qbi-amber" />
                财务回款与押金保障
              </div>
              <div className="mt-2 space-y-1 text-[12px]">
                <div className="flex justify-between">
                  <span className="text-qbi-muted">逾期欠费：</span>
                  <span
                    className={`font-semibold tabular-nums ${
                      tenant.arAmount > 0 ? 'text-qbi-red' : 'text-qbi-green'
                    }`}
                  >
                    {tenant.arAmount > 0 ? `${tenant.arAmount} 万元` : '无欠费'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-qbi-muted">最长账龄：</span>
                  <span className="font-medium tabular-nums">
                    {tenant.arDays > 0 ? `${tenant.arDays} 天 (${tenant.agingBucket})` : '-'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-qbi-muted">实缴押金：</span>
                  <span className="font-medium tabular-nums">{tenant.deposit} 万元</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-qbi-muted">押金覆盖率：</span>
                  <span
                    className={`font-semibold tabular-nums ${
                      tenant.arAmount === 0
                        ? 'text-qbi-green'
                        : tenant.depositCoverage < 1.0
                        ? 'text-qbi-red'
                        : 'text-qbi-amber'
                    }`}
                  >
                    {tenant.arAmount === 0 ? '全额安全' : `${tenant.depositCoverage} 倍`}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {tenant.posAnomalyDays >= 3 && (
            <div className="p-3 rounded-lg bg-qbi-redBg border border-[#FDC5BF] flex items-start gap-2 text-[12.5px] text-qbi-red">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <strong>POS 异常告警：</strong>该商户已连续 {tenant.posAnomalyDays} 天未完整回传日结销售数据，请商管督导现场核查收银机联网与隐瞒销售跑单嫌疑。
              </div>
            </div>
          )}

          {/* 管理动作建议 */}
          <div className="p-4 rounded-lg bg-qbi-primaryLight/60 border border-[#D4E3FF]">
            <h4 className="text-[13px] font-semibold text-[#1D3975] mb-2">
              商管 · 招商 · 财务协同管理建议
            </h4>
            <ul className="space-y-1.5 text-[12.5px] text-[#28457E]">
              {QUADRANT_ACTION[tenant.healthQuadrant].map((act, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-qbi-primary text-white text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
