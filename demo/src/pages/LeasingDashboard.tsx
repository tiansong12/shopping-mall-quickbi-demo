import React, { useMemo, useState } from 'react';
import type { EChartsOption } from 'echarts';
import { EChartBox } from '../components/EChartBox';
import { KpiCard } from '../components/KpiCard';
import { QuickBiCard } from '../components/QuickBiCard';
import { AggregatedData, CATEGORY_LIST } from '../data/mallData';
import { ExpiryBucket, GlobalFilters, TenantRecord } from '../types/bi';

interface LeasingDashboardProps {
  filters: GlobalFilters;
  data: AggregatedData;
  onInspectMetric: (metricId: string) => void;
  onSelectExpiryBucket: (bucket: ExpiryBucket | null) => void;
  onSelectTenant: (tenant: TenantRecord) => void;
}

export const LeasingDashboard: React.FC<LeasingDashboardProps> = ({
  filters,
  data,
  onInspectMetric,
  onSelectExpiryBucket,
  onSelectTenant,
}) => {
  const [tableTab, setTableTab] = useState<'expiry' | 'vacant'>('expiry');
  const { totals, monthlySeries, expiryLadder, filteredTenants, filteredVacantUnits } = data;

  const due90UnsettledRatio = useMemo(() => {
    const area90 = expiryLadder
      .filter((e) => e.bucket === '≤30天' || e.bucket === '31-90天')
      .reduce((s, e) => s + e.unsettledArea, 0);
    return Number(((area90 / (totals.gla || 1)) * 100).toFixed(2));
  }, [expiryLadder, totals.gla]);

  const expiryOption: EChartsOption = useMemo(() => {
    return {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      legend: { data: ['到期总面积 (㎡)', '其中未锁定续签/替补 (㎡)'], top: 0, textStyle: { fontSize: 11 } },
      grid: { top: 36, right: 20, bottom: 26, left: 52 },
      xAxis: {
        type: 'category',
        data: expiryLadder.map((e) => e.bucket),
        axisLine: { lineStyle: { color: '#E5E8EF' } },
        axisLabel: { color: '#4E5969', fontSize: 11 },
      },
      yAxis: {
        type: 'value',
        name: '㎡',
        splitLine: { lineStyle: { color: '#F2F3F5' } },
        axisLabel: { color: '#86909C', fontSize: 11 },
      },
      series: [
        {
          name: '到期总面积 (㎡)',
          type: 'bar',
          barWidth: 20,
          data: expiryLadder.map((e) => ({
            value: e.area,
            bucket: e.bucket,
            itemStyle: {
              color:
                filters.expiryBucket && filters.expiryBucket !== e.bucket
                  ? '#CBD5E1'
                  : '#2E74FF',
              borderRadius: [3, 3, 0, 0],
            },
          })),
        },
        {
          name: '其中未锁定续签/替补 (㎡)',
          type: 'bar',
          barWidth: 20,
          data: expiryLadder.map((e) => ({
            value: e.unsettledArea,
            bucket: e.bucket,
            itemStyle: {
              color:
                e.bucket === '≤30天' || e.bucket === '31-90天' ? '#F53F3F' : '#FF7D00',
              borderRadius: [3, 3, 0, 0],
            },
          })),
        },
      ],
    };
  }, [expiryLadder, filters.expiryBucket]);

  const occTrendOption: EChartsOption = useMemo(() => {
    return {
      tooltip: { trigger: 'axis' },
      legend: { data: ['固定租金 (万)', '提成租金 (万)', 'GLA 出租率 (%)'], top: 0, textStyle: { fontSize: 11 } },
      grid: { top: 36, right: 46, bottom: 26, left: 50 },
      xAxis: {
        type: 'category',
        data: monthlySeries.map((m) => m.monthLabel),
        axisLine: { lineStyle: { color: '#E5E8EF' } },
        axisLabel: { color: '#4E5969', fontSize: 11 },
      },
      yAxis: [
        {
          type: 'value',
          name: '万元',
          splitLine: { lineStyle: { color: '#F2F3F5' } },
          axisLabel: { color: '#86909C', fontSize: 11 },
        },
        {
          type: 'value',
          name: '出租率%',
          min: 88,
          max: 100,
          splitLine: { show: false },
          axisLabel: { color: '#86909C', fontSize: 11, formatter: '{value}%' },
        },
      ],
      series: [
        {
          name: '固定租金 (万)',
          type: 'bar',
          stack: 'rent',
          barWidth: 18,
          itemStyle: { color: '#2E74FF' },
          data: monthlySeries.map((m) => m.rentFixed),
        },
        {
          name: '提成租金 (万)',
          type: 'bar',
          stack: 'rent',
          barWidth: 18,
          itemStyle: { color: '#14C9C9', borderRadius: [3, 3, 0, 0] },
          data: monthlySeries.map((m) => m.rentCommission),
        },
        {
          name: 'GLA 出租率 (%)',
          type: 'line',
          yAxisIndex: 1,
          smooth: true,
          symbolSize: 6,
          lineStyle: { color: '#00B42A', width: 2.5 },
          itemStyle: { color: '#00B42A' },
          data: monthlySeries.map((m) => m.occupancyRate),
        },
      ],
    };
  }, [monthlySeries]);

  const leasingFunnelOption: EChartsOption = useMemo(() => {
    const vacantArea = Math.max(1800, Math.round((totals.gla * totals.vacancyRate) / 100));
    const reserve = Math.round(vacantArea * 3.2);
    const viewing = Math.round(vacantArea * 2.1);
    const approving = Math.round(vacantArea * 1.15);
    const signed = Math.round(vacantArea * 0.68);
    return {
      tooltip: { trigger: 'item', formatter: '{b}: {c} ㎡' },
      series: [
        {
          type: 'funnel',
          left: '12%',
          top: 14,
          bottom: 14,
          width: '76%',
          gap: 4,
          label: { show: true, position: 'inside', formatter: '{b}\n{c}㎡', color: '#fff', fontSize: 11.5 },
          data: [
            { value: reserve, name: '意向储备池', itemStyle: { color: '#2E74FF' } },
            { value: viewing, name: '带看深化洽谈', itemStyle: { color: '#4E8EFF' } },
            { value: approving, name: '定铺上会审批', itemStyle: { color: '#14C9C9' } },
            { value: signed, name: '正式合同签约', itemStyle: { color: '#00B42A' } },
          ],
        },
      ],
    };
  }, [totals.gla, totals.vacancyRate]);

  const reversionByCatOption: EChartsOption = useMemo(() => {
    const rows = CATEGORY_LIST.map((cat) => {
      const list = filteredTenants.filter((t) => t.category === cat);
      const avg =
        list.length > 0
          ? Number((list.reduce((s, t) => s + t.reversionRate, 0) / list.length).toFixed(1))
          : 0;
      return { cat, avg };
    });
    return {
      tooltip: { trigger: 'axis', formatter: '{b}: {c}%' },
      grid: { top: 24, right: 20, bottom: 26, left: 46 },
      xAxis: {
        type: 'category',
        data: rows.map((r) => r.cat),
        axisLine: { lineStyle: { color: '#E5E8EF' } },
        axisLabel: { color: '#4E5969', fontSize: 11 },
      },
      yAxis: {
        type: 'value',
        name: '%',
        splitLine: { lineStyle: { color: '#F2F3F5' } },
        axisLabel: { color: '#86909C', fontSize: 11, formatter: '{value}%' },
      },
      series: [
        {
          type: 'bar',
          barWidth: 26,
          data: rows.map((r) => ({
            value: r.avg,
            itemStyle: {
              color: r.avg >= 5 ? '#00B42A' : r.avg >= 0 ? '#2E74FF' : '#F53F3F',
              borderRadius: r.avg >= 0 ? [4, 4, 0, 0] : [0, 0, 4, 4],
            },
          })),
        },
      ],
    };
  }, [filteredTenants]);

  const sortedExpiryTenants = useMemo(() => {
    return [...filteredTenants].sort((a, b) => a.daysToExpire - b.daysToExpire);
  }, [filteredTenants]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        <KpiCard
          title="GLA 综合出租率"
          value={`${totals.occupancyRate}`}
          unit="%"
          metricId="LSE-001"
          onInspectMetric={onInspectMetric}
          deltaLabel="可租GLA"
          deltaValue={`${(totals.gla / 10000).toFixed(1)}万㎡`}
          isPositive={totals.occupancyRate >= 95}
          status={totals.occupancyRate >= 95 ? 'green' : totals.occupancyRate >= 92 ? 'amber' : 'red'}
          statusText={totals.occupancyRate >= 95 ? '健康达标' : '加速招商'}
          progressPercent={totals.occupancyRate}
        />
        <KpiCard
          title="实际空置率"
          value={`${totals.vacancyRate}`}
          unit="%"
          metricId="LSE-001"
          onInspectMetric={onInspectMetric}
          deltaLabel="空置面积"
          deltaValue={`${Math.round((totals.gla * totals.vacancyRate) / 100).toLocaleString()}㎡`}
          isPositiveGood={false}
          isPositive={totals.vacancyRate > 5}
          status={totals.vacancyRate <= 5 ? 'green' : totals.vacancyRate <= 8 ? 'amber' : 'red'}
          statusText={totals.vacancyRate <= 5 ? '控制良好' : '去化压力'}
        />
        <KpiCard
          title="90天内未定到期占比"
          value={`${due90UnsettledRatio}`}
          unit="%"
          metricId="LSE-005"
          onInspectMetric={onInspectMetric}
          deltaLabel="红线阈值"
          deltaValue="3.0%"
          isPositiveGood={false}
          isPositive={due90UnsettledRatio > 3}
          status={due90UnsettledRatio <= 1.5 ? 'green' : due90UnsettledRatio <= 3 ? 'amber' : 'red'}
          statusText={due90UnsettledRatio <= 1.5 ? '可控' : '需提前锁定'}
        />
        <KpiCard
          title="续签租金增长率"
          value={`${totals.avgReversionRate >= 0 ? '+' : ''}${totals.avgReversionRate}`}
          unit="%"
          metricId="LSE-006"
          onInspectMetric={onInspectMetric}
          deltaLabel="目标基准"
          deltaValue="+5.0%"
          isPositive={totals.avgReversionRate >= 0}
          status={totals.avgReversionRate >= 5 ? 'green' : totals.avgReversionRate >= 0 ? 'amber' : 'red'}
          statusText={totals.avgReversionRate >= 5 ? '强议价力' : '结构性调改'}
        />
        <KpiCard
          title="提成租金占总租比"
          value={`${totals.commissionShare}`}
          unit="%"
          metricId="LSE-008"
          onInspectMetric={onInspectMetric}
          deltaLabel="分成弹性"
          deltaValue="≥10%为优"
          isPositive={totals.commissionShare >= 10}
          status={totals.commissionShare >= 10 ? 'green' : 'amber'}
          statusText={totals.commissionShare >= 10 ? '弹性优异' : '挖潜提成'}
        />
        <KpiCard
          title="空置铺位平均去化"
          value={`${totals.avgVacantDays}`}
          unit="天"
          metricId="LSE-009"
          onInspectMetric={onInspectMetric}
          deltaLabel="标杆周期"
          deltaValue="≤45天"
          isPositiveGood={false}
          isPositive={totals.avgVacantDays > 45}
          status={totals.avgVacantDays <= 45 ? 'green' : totals.avgVacantDays <= 75 ? 'amber' : 'red'}
          statusText={totals.avgVacantDays <= 45 ? '流转高效' : '去化偏慢'}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <QuickBiCard
          className="lg:col-span-6"
          title="租约到期阶梯分布（180-90-30 天管控法）"
          subtitle="点击任意到期阶梯柱条，联动过滤下方到期铺位台账"
          metricId="LSE-005"
          onInspectMetric={onInspectMetric}
          linkageLabel={filters.expiryBucket ? `到期区间：${filters.expiryBucket}` : null}
          onClearLinkage={() => onSelectExpiryBucket(null)}
        >
          <EChartBox
            option={expiryOption}
            height={255}
            onChartClick={(raw) => {
              const p = raw as { data?: { bucket?: ExpiryBucket } };
              if (p?.data?.bucket) {
                onSelectExpiryBucket(
                  filters.expiryBucket === p.data.bucket ? null : p.data.bucket
                );
              }
            }}
          />
        </QuickBiCard>

        <QuickBiCard
          className="lg:col-span-6"
          title="月度固定/提成租金结构与出租率走势"
          subtitle="同时跟踪租金结构弹性与 GLA 出租率变化"
          metricId="LSE-008"
          onInspectMetric={onInspectMetric}
        >
          <EChartBox option={occTrendOption} height={255} />
        </QuickBiCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <QuickBiCard
          className="lg:col-span-5"
          title="招商储客与跟进转化漏斗"
          subtitle="行业标杆要求意向储备池面积至少为空置面积的 3.0 倍"
          metricId="LSE-009"
          onInspectMetric={onInspectMetric}
        >
          <EChartBox option={leasingFunnelOption} height={240} />
        </QuickBiCard>

        <QuickBiCard
          className="lg:col-span-7"
          title="分业态续签租金涨跌幅（Reversion Rate）"
          subtitle="直观体现各业态在招商谈判中的溢价与议价能力"
          metricId="LSE-006"
          onInspectMetric={onInspectMetric}
        >
          <EChartBox option={reversionByCatOption} height={240} />
        </QuickBiCard>
      </div>

      <QuickBiCard
        title="招商租约到期与待租空铺台账"
        subtitle="点击到期商户行查看 360° 经营表现以辅助“续签涨租 vs 调改替换”决策"
        metricId="LSE-005"
        onInspectMetric={onInspectMetric}
        headerExtra={
          <div className="inline-flex rounded-md bg-[#F2F3F5] p-0.5 text-[12px]">
            <button
              type="button"
              onClick={() => setTableTab('expiry')}
              className={`px-3 py-1 rounded font-medium transition-colors ${
                tableTab === 'expiry' ? 'bg-white text-qbi-primary shadow-sm' : 'text-qbi-text'
              }`}
            >
              到期租约管控 ({sortedExpiryTenants.length})
            </button>
            <button
              type="button"
              onClick={() => setTableTab('vacant')}
              className={`px-3 py-1 rounded font-medium transition-colors ${
                tableTab === 'vacant' ? 'bg-white text-qbi-primary shadow-sm' : 'text-qbi-text'
              }`}
            >
              在招空置铺位 ({filteredVacantUnits.length})
            </button>
          </div>
        }
      >
        {tableTab === 'expiry' ? (
          <div className="overflow-x-auto max-h-[320px]">
            <table className="w-full text-left border-collapse text-[12.5px]">
              <thead className="sticky top-0 bg-[#F8FAFC] z-10">
                <tr className="border-b border-qbi-border text-qbi-muted text-[11.5px]">
                  <th className="py-2.5 px-3 font-medium">项目 · 铺位</th>
                  <th className="py-2.5 px-2 font-medium">当前品牌</th>
                  <th className="py-2.5 px-2 font-medium">业态</th>
                  <th className="py-2.5 px-2 font-medium text-right">面积(㎡)</th>
                  <th className="py-2.5 px-2 font-medium text-right">现租坪效</th>
                  <th className="py-2.5 px-2 font-medium text-right">合同到期日</th>
                  <th className="py-2.5 px-2 font-medium text-right">剩余天数</th>
                  <th className="py-2.5 px-2 font-medium text-right">续约预期涨跌</th>
                  <th className="py-2.5 px-2 font-medium text-center">谈判进展</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F2F5] tabular-nums">
                {sortedExpiryTenants.map((t) => (
                  <tr
                    key={t.id}
                    onClick={() => onSelectTenant(t)}
                    className="hover:bg-[#F7FAFF] cursor-pointer"
                  >
                    <td className="py-2 px-3 text-qbi-text">
                      {t.mallName.slice(0, 4)} · <span className="font-medium text-qbi-dark">{t.unitNo}</span>
                    </td>
                    <td className="py-2 px-2 font-semibold text-qbi-dark">{t.brand}</td>
                    <td className="py-2 px-2 text-qbi-text">{t.category}</td>
                    <td className="py-2 px-2 text-right">{t.area}</td>
                    <td className="py-2 px-2 text-right">{t.rentPerSqm} 元/㎡</td>
                    <td className="py-2 px-2 text-right text-qbi-muted">{t.leaseEndDate}</td>
                    <td
                      className={`py-2 px-2 text-right font-bold ${
                        t.daysToExpire <= 30
                          ? 'text-qbi-red'
                          : t.daysToExpire <= 90
                          ? 'text-qbi-amber'
                          : 'text-qbi-dark'
                      }`}
                    >
                      {t.daysToExpire} 天
                    </td>
                    <td
                      className={`py-2 px-2 text-right font-semibold ${
                        t.reversionRate >= 0 ? 'text-qbi-green' : 'text-qbi-red'
                      }`}
                    >
                      {t.reversionRate >= 0 ? `+${t.reversionRate}%` : `${t.reversionRate}%`}
                    </td>
                    <td className="py-2 px-2 text-center">
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                          t.renewalStatus === '已锁定续签' || t.renewalStatus === '正常履约'
                            ? 'bg-qbi-greenBg text-qbi-green'
                            : t.renewalStatus === '谈判中'
                            ? 'bg-qbi-amberBg text-qbi-amber'
                            : 'bg-qbi-redBg text-qbi-red'
                        }`}
                      >
                        {t.renewalStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto max-h-[320px]">
            <table className="w-full text-left border-collapse text-[12.5px]">
              <thead className="sticky top-0 bg-[#F8FAFC] z-10">
                <tr className="border-b border-qbi-border text-qbi-muted text-[11.5px]">
                  <th className="py-2.5 px-3 font-medium">项目 · 铺位</th>
                  <th className="py-2.5 px-2 font-medium">规划业态</th>
                  <th className="py-2.5 px-2 font-medium text-right">面积(㎡)</th>
                  <th className="py-2.5 px-2 font-medium text-right">空置天数</th>
                  <th className="py-2.5 px-2 font-medium text-right">预算单价(元/㎡)</th>
                  <th className="py-2.5 px-2 font-medium">意向推进品牌</th>
                  <th className="py-2.5 px-2 font-medium text-center">招商阶段</th>
                  <th className="py-2.5 px-2 font-medium">负责人</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F2F5] tabular-nums">
                {filteredVacantUnits.map((v) => (
                  <tr key={v.id} className="hover:bg-[#F7FAFF]">
                    <td className="py-2 px-3">
                      <span className="text-qbi-text">{v.mallName.slice(0, 4)} · </span>
                      <span className="font-semibold text-qbi-dark">{v.unitNo}</span>
                    </td>
                    <td className="py-2 px-2 text-qbi-text">{v.targetCategory}</td>
                    <td className="py-2 px-2 text-right">{v.area}</td>
                    <td
                      className={`py-2 px-2 text-right font-bold ${
                        v.vacantDays > 75 ? 'text-qbi-red' : v.vacantDays > 45 ? 'text-qbi-amber' : 'text-qbi-green'
                      }`}
                    >
                      {v.vacantDays} 天
                    </td>
                    <td className="py-2 px-2 text-right">{v.expectedRentPerSqm}</td>
                    <td className="py-2 px-2 font-medium text-qbi-dark">{v.candidateBrand}</td>
                    <td className="py-2 px-2 text-center">
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                          v.stage === '合同签约'
                            ? 'bg-qbi-greenBg text-qbi-green'
                            : v.stage === '定铺审批'
                            ? 'bg-qbi-primaryLight text-qbi-primary'
                            : v.stage === '带看洽谈'
                            ? 'bg-qbi-amberBg text-qbi-amber'
                            : 'bg-qbi-redBg text-qbi-red'
                        }`}
                      >
                        {v.stage}
                      </span>
                    </td>
                    <td className="py-2 px-2 text-qbi-text">{v.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </QuickBiCard>
    </div>
  );
};
