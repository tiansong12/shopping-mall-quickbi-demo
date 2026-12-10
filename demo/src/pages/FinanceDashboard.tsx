import React, { useMemo } from 'react';
import type { EChartsOption } from 'echarts';
import { EChartBox } from '../components/EChartBox';
import { KpiCard } from '../components/KpiCard';
import { QuickBiCard } from '../components/QuickBiCard';
import { AggregatedData } from '../data/mallData';
import { AgingBucket, GlobalFilters, TenantRecord } from '../types/bi';

interface FinanceDashboardProps {
  filters: GlobalFilters;
  data: AggregatedData;
  onInspectMetric: (metricId: string) => void;
  onSelectAgingBucket: (bucket: Exclude<AgingBucket, '无欠费'> | null) => void;
  onSelectTenant: (tenant: TenantRecord) => void;
}

export const FinanceDashboard: React.FC<FinanceDashboardProps> = ({
  filters,
  data,
  onInspectMetric,
  onSelectAgingBucket,
  onSelectTenant,
}) => {
  const { totals, monthlySeries, agingLadder, filteredTenants, activeMalls } = data;

  // NOI 价值瀑布图
  const noiWaterfallOption: EChartsOption = useMemo(() => {
    const fixed = totals.rentFixed;
    const comm = totals.rentCommission;
    const prop = totals.propertyFee;
    const div = totals.diversifiedIncome;
    const cost = totals.opCost;
    const noi = totals.noi;

    const placeholders = [
      0,
      fixed,
      fixed + comm,
      fixed + comm + prop,
      noi,
      0,
    ];
    const bars = [
      { value: fixed, itemStyle: { color: '#2E74FF', borderRadius: [3, 3, 0, 0] } },
      { value: comm, itemStyle: { color: '#14C9C9', borderRadius: [3, 3, 0, 0] } },
      { value: prop, itemStyle: { color: '#5B8FF9', borderRadius: [3, 3, 0, 0] } },
      { value: div, itemStyle: { color: '#722ED1', borderRadius: [3, 3, 0, 0] } },
      { value: cost, itemStyle: { color: '#F53F3F', borderRadius: [3, 3, 0, 0] } },
      { value: noi, itemStyle: { color: '#00B42A', borderRadius: [3, 3, 0, 0] } },
    ];

    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter: (raw: unknown) => {
          const arr = raw as Array<{ name: string; value: number; seriesName: string }>;
          const item = arr[1] || arr[0];
          if (!item) return '';
          return `${item.name}：<b>${Number(item.value).toLocaleString()}</b> 万元`;
        },
      },
      grid: { top: 28, right: 18, bottom: 30, left: 56 },
      xAxis: {
        type: 'category',
        data: ['固定租金(+)', '提成租金(+)', '物管费(+)', '多经收入(+)', '运营成本(-)', 'NOI净收益(=)'],
        axisLine: { lineStyle: { color: '#E5E8EF' } },
        axisLabel: { color: '#4E5969', fontSize: 11 },
      },
      yAxis: {
        type: 'value',
        name: '万元',
        splitLine: { lineStyle: { color: '#F2F3F5' } },
        axisLabel: { color: '#86909C', fontSize: 11 },
      },
      series: [
        {
          name: '辅助占位',
          type: 'bar',
          stack: 'waterfall',
          itemStyle: { borderColor: 'transparent', color: 'transparent' },
          emphasis: { itemStyle: { borderColor: 'transparent', color: 'transparent' } },
          data: placeholders,
        },
        {
          name: '金额',
          type: 'bar',
          stack: 'waterfall',
          barWidth: 30,
          label: { show: true, position: 'top', fontSize: 10.5, color: '#1D2129' },
          data: bars,
        },
      ],
    };
  }, [totals]);

  const collectionTrendOption: EChartsOption = useMemo(() => {
    return {
      tooltip: { trigger: 'axis' },
      legend: { data: ['当期应收 (万)', '当期实收 (万)', '收缴率 (%)'], top: 0, textStyle: { fontSize: 11 } },
      grid: { top: 36, right: 48, bottom: 26, left: 52 },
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
          name: '收缴率%',
          min: 90,
          max: 100.5,
          splitLine: { show: false },
          axisLabel: { color: '#86909C', fontSize: 11, formatter: '{value}%' },
        },
      ],
      series: [
        {
          name: '当期应收 (万)',
          type: 'bar',
          barWidth: 14,
          itemStyle: { color: '#D0DCEB', borderRadius: [3, 3, 0, 0] },
          data: monthlySeries.map((m) => m.receivable),
        },
        {
          name: '当期实收 (万)',
          type: 'bar',
          barWidth: 14,
          itemStyle: { color: '#2E74FF', borderRadius: [3, 3, 0, 0] },
          data: monthlySeries.map((m) => m.collected),
        },
        {
          name: '收缴率 (%)',
          type: 'line',
          yAxisIndex: 1,
          smooth: true,
          symbolSize: 6,
          lineStyle: { color: '#00B42A', width: 2.5 },
          itemStyle: { color: '#00B42A' },
          data: monthlySeries.map((m) => m.collectionRate),
          markLine: {
            silent: true,
            symbol: 'none',
            lineStyle: { type: 'dashed', color: '#F53F3F' },
            label: { formatter: '96%红线', fontSize: 10, color: '#F53F3F' },
            data: [{ yAxis: 96 }],
          },
        },
      ],
    };
  }, [monthlySeries]);

  const agingOption: EChartsOption = useMemo(() => {
    return {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      grid: { top: 28, right: 20, bottom: 26, left: 48 },
      xAxis: {
        type: 'category',
        data: agingLadder.map((a) => a.bucket),
        axisLine: { lineStyle: { color: '#E5E8EF' } },
        axisLabel: { color: '#4E5969', fontSize: 11 },
      },
      yAxis: {
        type: 'value',
        name: '万元',
        splitLine: { lineStyle: { color: '#F2F3F5' } },
        axisLabel: { color: '#86909C', fontSize: 11 },
      },
      series: [
        {
          name: '欠费金额 (万元)',
          type: 'bar',
          barWidth: 32,
          label: { show: true, position: 'top', formatter: '{c}万', fontSize: 11 },
          data: agingLadder.map((a) => ({
            value: a.amount,
            agingBucket: a.bucket,
            itemStyle: {
              color:
                filters.agingBucket && filters.agingBucket !== a.bucket
                  ? '#CBD5E1'
                  : a.bucket === '90天+'
                  ? '#F53F3F'
                  : a.bucket === '61-90天'
                  ? '#FF7D00'
                  : '#2E74FF',
              borderRadius: [4, 4, 0, 0],
            },
          })),
        },
      ],
    };
  }, [agingLadder, filters.agingBucket]);

  const budgetDeviationRows = useMemo(() => {
    return activeMalls.map((m) => {
      const slice =
        filters.timeRange === 'MTD'
          ? m.monthly.slice(-1)
          : filters.timeRange === 'QTD'
          ? m.monthly.slice(-2)
          : m.monthly;
      const rev = slice.reduce((s, r) => s + r.revenue, 0);
      const cost = slice.reduce((s, r) => s + r.opCost, 0);
      const costBudget = slice.reduce((s, r) => s + r.costBudget, 0);
      const noi = slice.reduce((s, r) => s + r.noi, 0);
      const noiBudget = slice.reduce((s, r) => s + r.noiBudget, 0);
      const costVar = Number((((cost - costBudget) / (costBudget || 1)) * 100).toFixed(1));
      const noiVar = Number((((noi - noiBudget) / (noiBudget || 1)) * 100).toFixed(1));
      return {
        id: m.id,
        name: m.shortName,
        rev,
        cost,
        costBudget,
        costVar,
        noi,
        noiBudget,
        noiVar,
      };
    });
  }, [activeMalls, filters.timeRange]);

  const arTenants = useMemo(() => {
    return [...filteredTenants]
      .filter((t) => t.arAmount > 0)
      .sort((a, b) => a.depositCoverage - b.depositCoverage);
  }, [filteredTenants]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        <KpiCard
          title="营业总收入"
          value={totals.revenue.toLocaleString()}
          unit="万元"
          metricId="EXE-002"
          onInspectMetric={onInspectMetric}
          deltaLabel="运营成本"
          deltaValue={`${totals.opCost.toLocaleString()}万`}
          isPositive={true}
          status="green"
          statusText="权责确认"
        />
        <KpiCard
          title="净营业收入 (NOI)"
          value={totals.noi.toLocaleString()}
          unit="万元"
          metricId="FIN-001"
          onInspectMetric={onInspectMetric}
          deltaLabel="NOI Margin"
          deltaValue={`${totals.noiMargin}%`}
          isPositive={totals.noiBudgetAchieve >= 100}
          status={totals.noiBudgetAchieve >= 100 ? 'green' : totals.noiBudgetAchieve >= 93 ? 'amber' : 'red'}
          statusText={`达成 ${totals.noiBudgetAchieve}%`}
          progressPercent={totals.noiBudgetAchieve}
        />
        <KpiCard
          title="当期费用收缴率"
          value={`${totals.collectionRate}`}
          unit="%"
          metricId="FIN-003"
          onInspectMetric={onInspectMetric}
          deltaLabel="实收/应收"
          deltaValue={`${totals.collected}/${totals.receivable}`}
          isPositive={totals.collectionRate >= 98.5}
          status={totals.collectionRate >= 98.5 ? 'green' : totals.collectionRate >= 96 ? 'amber' : 'red'}
          statusText={totals.collectionRate >= 98.5 ? '回款极佳' : totals.collectionRate >= 96 ? '催收中' : '低于红线'}
          progressPercent={totals.collectionRate}
        />
        <KpiCard
          title="期末累计欠费"
          value={`${totals.totalAr}`}
          unit="万元"
          metricId="FIN-005"
          onInspectMetric={onInspectMetric}
          deltaLabel="90天+占比"
          deltaValue={`${totals.arOver90Ratio}%`}
          isPositiveGood={false}
          isPositive={totals.arOver90Ratio > 18}
          status={totals.arOver90Ratio <= 10 ? 'green' : totals.arOver90Ratio <= 25 ? 'amber' : 'red'}
          statusText={totals.arOver90Ratio > 25 ? '高龄账款预警' : '账龄可控'}
        />
        <KpiCard
          title="欠费押金覆盖率"
          value={`${totals.avgDepositCoverage}`}
          unit="倍"
          metricId="FIN-006"
          onInspectMetric={onInspectMetric}
          deltaLabel="安全阈值"
          deltaValue="≥2.0x"
          isPositive={totals.avgDepositCoverage >= 2}
          status={totals.avgDepositCoverage >= 2 ? 'green' : totals.avgDepositCoverage >= 1.2 ? 'amber' : 'red'}
          statusText={totals.avgDepositCoverage >= 2 ? '安全垫足' : '谨防穿仓'}
        />
        <KpiCard
          title="多经收入占比"
          value={`${totals.diversifiedShare}`}
          unit="%"
          metricId="FIN-007"
          onInspectMetric={onInspectMetric}
          deltaLabel="多经金额"
          deltaValue={`${totals.diversifiedIncome.toLocaleString()}万`}
          isPositive={totals.diversifiedShare >= 7.5}
          status={totals.diversifiedShare >= 7.5 ? 'green' : 'amber'}
          statusText={totals.diversifiedShare >= 7.5 ? '高毛利增厚' : '空间待挖'}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <QuickBiCard
          className="lg:col-span-6"
          title="NOI 价值树瀑布拆解（营收加项 − 运营成本 = NOI）"
          subtitle="直观呈现固定租金、提成、物管、多经与成本对净收益的贡献路径"
          metricId="FIN-001"
          onInspectMetric={onInspectMetric}
        >
          <EChartBox option={noiWaterfallOption} height={260} />
        </QuickBiCard>

        <QuickBiCard
          className="lg:col-span-6"
          title="月度应收/实收金额与收缴率趋势"
          subtitle="红色虚线为 96% 现金流收缴底线"
          metricId="FIN-003"
          onInspectMetric={onInspectMetric}
        >
          <EChartBox option={collectionTrendOption} height={260} />
        </QuickBiCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <QuickBiCard
          className="lg:col-span-5"
          title="逾期欠费账龄结构分布"
          subtitle="点击账龄柱条联动过滤下方高风险欠费台账"
          metricId="FIN-005"
          onInspectMetric={onInspectMetric}
          linkageLabel={filters.agingBucket ? `账龄：${filters.agingBucket}` : null}
          onClearLinkage={() => onSelectAgingBucket(null)}
        >
          <EChartBox
            option={agingOption}
            height={235}
            onChartClick={(raw) => {
              const p = raw as { data?: { agingBucket?: Exclude<AgingBucket, '无欠费'> } };
              if (p?.data?.agingBucket) {
                onSelectAgingBucket(
                  filters.agingBucket === p.data.agingBucket ? null : p.data.agingBucket
                );
              }
            }}
          />
        </QuickBiCard>

        <QuickBiCard
          className="lg:col-span-7"
          title="项目运营成本与 NOI 预算执行偏差监控"
          subtitle="识别成本超支与预算缺口来源项目"
          metricId="FIN-001"
          onInspectMetric={onInspectMetric}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[12.5px]">
              <thead>
                <tr className="border-b border-qbi-border bg-[#F8FAFC] text-qbi-muted text-[11.5px]">
                  <th className="py-2.5 px-3 font-medium">项目名称</th>
                  <th className="py-2.5 px-2 font-medium text-right">营业总收入</th>
                  <th className="py-2.5 px-2 font-medium text-right">实际成本</th>
                  <th className="py-2.5 px-2 font-medium text-right">预算成本</th>
                  <th className="py-2.5 px-2 font-medium text-right">成本偏差</th>
                  <th className="py-2.5 px-2 font-medium text-right">实际 NOI</th>
                  <th className="py-2.5 px-2 font-medium text-right">NOI 偏差</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F2F5] tabular-nums">
                {budgetDeviationRows.map((r) => (
                  <tr key={r.id} className="hover:bg-[#F7FAFF]">
                    <td className="py-2.5 px-3 font-semibold text-qbi-dark">{r.name}</td>
                    <td className="py-2.5 px-2 text-right">{r.rev.toLocaleString()} 万</td>
                    <td className="py-2.5 px-2 text-right">{r.cost.toLocaleString()} 万</td>
                    <td className="py-2.5 px-2 text-right text-qbi-muted">{r.costBudget.toLocaleString()} 万</td>
                    <td
                      className={`py-2.5 px-2 text-right font-semibold ${
                        r.costVar > 3 ? 'text-qbi-red' : r.costVar > 0 ? 'text-qbi-amber' : 'text-qbi-green'
                      }`}
                    >
                      {r.costVar >= 0 ? `+${r.costVar}%` : `${r.costVar}%`}
                    </td>
                    <td className="py-2.5 px-2 text-right font-semibold">{r.noi.toLocaleString()} 万</td>
                    <td
                      className={`py-2.5 px-2 text-right font-semibold ${
                        r.noiVar >= 0 ? 'text-qbi-green' : r.noiVar >= -5 ? 'text-qbi-amber' : 'text-qbi-red'
                      }`}
                    >
                      {r.noiVar >= 0 ? `+${r.noiVar}%` : `${r.noiVar}%`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </QuickBiCard>
      </div>

      <QuickBiCard
        title="高风险欠费商户与押金覆盖率预警台账"
        subtitle="按押金覆盖倍数升序排列；覆盖率 < 1.0x 表示已发生穿仓风险，点击行查看 360° 详情"
        metricId="FIN-006"
        onInspectMetric={onInspectMetric}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[12.5px]">
            <thead>
              <tr className="border-b border-qbi-border bg-[#F8FAFC] text-qbi-muted text-[11.5px]">
                <th className="py-2.5 px-3 font-medium">项目 · 铺位</th>
                <th className="py-2.5 px-2 font-medium">商户品牌</th>
                <th className="py-2.5 px-2 font-medium">业态</th>
                <th className="py-2.5 px-2 font-medium text-right">累计欠费(万)</th>
                <th className="py-2.5 px-2 font-medium text-right">最长账龄</th>
                <th className="py-2.5 px-2 font-medium text-center">账龄分段</th>
                <th className="py-2.5 px-2 font-medium text-right">实缴押金(万)</th>
                <th className="py-2.5 px-2 font-medium text-right">押金覆盖率</th>
                <th className="py-2.5 px-2 font-medium text-center">风控状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F2F5] tabular-nums">
              {arTenants.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-qbi-muted">
                    当前筛选范围内无逾期欠费商户
                  </td>
                </tr>
              ) : (
                arTenants.map((t) => (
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
                    <td className="py-2 px-2 text-right font-bold text-qbi-red">{t.arAmount}</td>
                    <td className="py-2 px-2 text-right">{t.arDays} 天</td>
                    <td className="py-2 px-2 text-center">
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                          t.agingBucket === '90天+'
                            ? 'bg-qbi-redBg text-qbi-red'
                            : t.agingBucket === '61-90天'
                            ? 'bg-qbi-amberBg text-qbi-amber'
                            : 'bg-[#F2F3F5] text-qbi-text'
                        }`}
                      >
                        {t.agingBucket}
                      </span>
                    </td>
                    <td className="py-2 px-2 text-right">{t.deposit}</td>
                    <td
                      className={`py-2 px-2 text-right font-bold ${
                        t.depositCoverage < 1.0
                          ? 'text-qbi-red'
                          : t.depositCoverage < 2.0
                          ? 'text-qbi-amber'
                          : 'text-qbi-green'
                      }`}
                    >
                      {t.depositCoverage}x
                    </td>
                    <td className="py-2 px-2 text-center">
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                          t.depositCoverage < 1.0
                            ? 'bg-qbi-redBg text-qbi-red'
                            : t.depositCoverage < 2.0
                            ? 'bg-qbi-amberBg text-qbi-amber'
                            : 'bg-qbi-greenBg text-qbi-green'
                        }`}
                      >
                        {t.depositCoverage < 1.0 ? '已穿仓 · 法务介入' : t.depositCoverage < 2.0 ? '预警催缴' : '押金可控'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </QuickBiCard>
    </div>
  );
};
