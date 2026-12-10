import React, { useMemo } from 'react';
import type { EChartsOption } from 'echarts';
import { EChartBox } from '../components/EChartBox';
import { KpiCard } from '../components/KpiCard';
import { QuickBiCard } from '../components/QuickBiCard';
import { AggregatedData } from '../data/mallData';
import { GlobalFilters } from '../types/bi';

interface OperationsDashboardProps {
  filters: GlobalFilters;
  data: AggregatedData;
  onInspectMetric: (metricId: string) => void;
}

export const OperationsDashboard: React.FC<OperationsDashboardProps> = ({
  filters,
  data,
  onInspectMetric,
}) => {
  const { totals, monthlySeries, filteredCampaigns } = data;

  const trafficTrendOption: EChartsOption = useMemo(() => {
    return {
      tooltip: { trigger: 'axis' },
      legend: {
        data: ['进店客流 (万人次)', '去年同期客流', '提袋率 (%)'],
        top: 0,
        textStyle: { fontSize: 11 },
      },
      grid: { top: 36, right: 48, bottom: 26, left: 48 },
      xAxis: {
        type: 'category',
        data: monthlySeries.map((m) => m.monthLabel),
        axisLine: { lineStyle: { color: '#E5E8EF' } },
        axisLabel: { color: '#4E5969', fontSize: 11 },
      },
      yAxis: [
        {
          type: 'value',
          name: '万人次',
          nameTextStyle: { color: '#86909C', fontSize: 11 },
          splitLine: { lineStyle: { color: '#F2F3F5' } },
          axisLabel: { color: '#86909C', fontSize: 11 },
        },
        {
          type: 'value',
          name: '提袋率%',
          min: 15,
          max: 36,
          nameTextStyle: { color: '#86909C', fontSize: 11 },
          splitLine: { show: false },
          axisLabel: { color: '#86909C', fontSize: 11, formatter: '{value}%' },
        },
      ],
      series: [
        {
          name: '进店客流 (万人次)',
          type: 'bar',
          barWidth: 16,
          itemStyle: { color: '#2E74FF', borderRadius: [3, 3, 0, 0] },
          data: monthlySeries.map((m) => m.footfall),
        },
        {
          name: '去年同期客流',
          type: 'bar',
          barWidth: 12,
          itemStyle: { color: '#D0DCEB', borderRadius: [3, 3, 0, 0] },
          data: monthlySeries.map((m) => m.footfallLastYear),
        },
        {
          name: '提袋率 (%)',
          type: 'line',
          yAxisIndex: 1,
          smooth: true,
          symbolSize: 6,
          lineStyle: { color: '#FF7D00', width: 2.5 },
          itemStyle: { color: '#FF7D00' },
          data: monthlySeries.map((m) => Number(((m.transactions / (m.footfall || 1)) * 100).toFixed(1))),
        },
      ],
    };
  }, [monthlySeries]);

  const funnelOption: EChartsOption = useMemo(() => {
    const ff = totals.footfall;
    const tx = totals.transactions;
    const memberTx = Number(((tx * totals.memberSalesRatio) / 100).toFixed(1));
    const repurchase = Number(((memberTx * totals.memberRepurchaseRate) / 100).toFixed(1));

    return {
      tooltip: { trigger: 'item', formatter: '{b}: {c} 万人次' },
      series: [
        {
          name: '客流转化漏斗',
          type: 'funnel',
          left: '10%',
          top: 16,
          bottom: 16,
          width: '80%',
          sort: 'descending',
          gap: 4,
          label: { show: true, position: 'inside', formatter: '{b}\n{c}万', color: '#fff', fontSize: 11.5 },
          itemStyle: { borderColor: '#fff', borderWidth: 1 },
          data: [
            { value: ff, name: '进店总客流', itemStyle: { color: '#2E74FF' } },
            { value: Number((ff * 0.62).toFixed(1)), name: '有效逛店滞留 (>30min)', itemStyle: { color: '#4E8EFF' } },
            { value: tx, name: '成交消费小票', itemStyle: { color: '#14C9C9' } },
            { value: memberTx, name: '会员识别交易', itemStyle: { color: '#00B42A' } },
            { value: repurchase, name: '会员二次复购', itemStyle: { color: '#FF7D00' } },
          ],
        },
      ],
    };
  }, [totals]);

  const roiScatterOption: EChartsOption = useMemo(() => {
    return {
      tooltip: {
        trigger: 'item',
        formatter: (raw: unknown) => {
          const p = raw as { data?: { campaign?: typeof filteredCampaigns[0] } };
          const c = p.data?.campaign;
          if (!c) return '';
          return `<b>${c.name}</b><br/>${c.mallName} (${c.period})<br/>投入费用：${c.budgetCost} 万<br/>拉动销售：${c.drivenSales} 万<br/>活动 ROI：<b>${c.roi} 倍</b> · 新增会员 ${c.newMembers} 人`;
        },
      },
      grid: { top: 28, right: 28, bottom: 38, left: 52 },
      xAxis: {
        type: 'value',
        name: '活动投入费用 (万元)',
        nameLocation: 'middle',
        nameGap: 24,
        nameTextStyle: { color: '#86909C', fontSize: 11 },
        splitLine: { lineStyle: { color: '#F2F3F5' } },
        axisLabel: { color: '#86909C', fontSize: 11 },
      },
      yAxis: {
        type: 'value',
        name: '拉动销售 (万元)',
        nameTextStyle: { color: '#86909C', fontSize: 11 },
        splitLine: { lineStyle: { color: '#F2F3F5' } },
        axisLabel: { color: '#86909C', fontSize: 11 },
      },
      series: [
        {
          type: 'scatter',
          symbolSize: (val: number[]) => Math.max(16, Math.min(40, (val[2] || 10) * 1.9)),
          data: filteredCampaigns.map((c) => ({
            value: [c.budgetCost, c.drivenSales, c.roi],
            campaign: c,
            itemStyle: {
              color: c.roi >= 12 ? '#00B42A' : c.roi >= 8 ? '#2E74FF' : '#F53F3F',
              opacity: 0.85,
            },
          })),
        },
      ],
    };
  }, [filteredCampaigns]);

  const memberTierOption: EChartsOption = useMemo(() => {
    const scale = filters.mallId === 'ALL' ? 1 : 0.28;
    const tiers = [
      { tier: '黑金卡', count: Math.round(1.8 * scale * 10) / 10, gmvShare: 26, repurchase: 68.4 },
      { tier: '金卡', count: Math.round(6.4 * scale * 10) / 10, gmvShare: 34, repurchase: 52.1 },
      { tier: '银卡', count: Math.round(14.5 * scale * 10) / 10, gmvShare: 24, repurchase: 36.8 },
      { tier: '普卡注册', count: Math.round(38.2 * scale * 10) / 10, gmvShare: 16, repurchase: 19.2 },
    ];
    return {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      legend: { data: ['销售贡献占比 (%)', '季度复购率 (%)'], top: 0, textStyle: { fontSize: 11 } },
      grid: { top: 34, right: 20, bottom: 26, left: 42 },
      xAxis: {
        type: 'category',
        data: tiers.map((t) => t.tier),
        axisLine: { lineStyle: { color: '#E5E8EF' } },
        axisLabel: { color: '#4E5969', fontSize: 11 },
      },
      yAxis: {
        type: 'value',
        name: '%',
        splitLine: { lineStyle: { color: '#F2F3F5' } },
        axisLabel: { color: '#86909C', fontSize: 11 },
      },
      series: [
        {
          name: '销售贡献占比 (%)',
          type: 'bar',
          barWidth: 20,
          itemStyle: { color: '#2E74FF', borderRadius: [3, 3, 0, 0] },
          data: tiers.map((t) => t.gmvShare),
        },
        {
          name: '季度复购率 (%)',
          type: 'line',
          symbolSize: 7,
          lineStyle: { color: '#00B42A', width: 2.5 },
          itemStyle: { color: '#00B42A' },
          data: tiers.map((t) => t.repurchase),
        },
      ],
    };
  }, [filters.mallId]);

  const avgRoi =
    filteredCampaigns.length > 0
      ? Number(
          (
            filteredCampaigns.reduce((s, c) => s + c.drivenSales, 0) /
            (filteredCampaigns.reduce((s, c) => s + c.budgetCost, 0) || 1)
          ).toFixed(1)
        )
      : 0;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        <KpiCard
          title="进店总客流"
          value={`${totals.footfall}`}
          unit="万人次"
          metricId="OPS-001"
          onInspectMetric={onInspectMetric}
          deltaLabel="同比"
          deltaValue={`${totals.footfallYoy >= 0 ? '+' : ''}${totals.footfallYoy}%`}
          isPositive={totals.footfallYoy >= 0}
          status={totals.footfallYoy >= 5 ? 'green' : totals.footfallYoy >= -2 ? 'amber' : 'red'}
          statusText={totals.footfallYoy >= 5 ? '引流强劲' : '增速放缓'}
        />
        <KpiCard
          title="客流提袋率"
          value={`${totals.bagRate}`}
          unit="%"
          metricId="OPS-002"
          onInspectMetric={onInspectMetric}
          deltaLabel="达标线"
          deltaValue="26.0%"
          isPositive={totals.bagRate >= 26}
          status={totals.bagRate >= 26 ? 'green' : totals.bagRate >= 20 ? 'amber' : 'red'}
          statusText={totals.bagRate >= 26 ? '转化优秀' : '需提转化'}
        />
        <KpiCard
          title="平均客单价 (ATV)"
          value={`${totals.avgTicket}`}
          unit="元/笔"
          metricId="OPS-003"
          onInspectMetric={onInspectMetric}
          deltaLabel="有效小票"
          deltaValue={`${totals.transactions}万笔`}
          isPositive={true}
          status="green"
          statusText="稳健"
        />
        <KpiCard
          title="会员消费占比"
          value={`${totals.memberSalesRatio}`}
          unit="%"
          metricId="OPS-005"
          onInspectMetric={onInspectMetric}
          deltaLabel="月活会员"
          deltaValue={`${totals.activeMembers}万人`}
          isPositive={totals.memberSalesRatio >= 45}
          status={totals.memberSalesRatio >= 45 ? 'green' : totals.memberSalesRatio >= 35 ? 'amber' : 'red'}
          statusText={totals.memberSalesRatio >= 45 ? '私域强劲' : '持续拉新'}
          progressPercent={totals.memberSalesRatio}
        />
        <KpiCard
          title="会员季度复购率"
          value={`${totals.memberRepurchaseRate}`}
          unit="%"
          metricId="OPS-006"
          onInspectMetric={onInspectMetric}
          deltaLabel="行业标杆"
          deltaValue="38.0%"
          isPositive={totals.memberRepurchaseRate >= 38}
          status={totals.memberRepurchaseRate >= 38 ? 'green' : 'amber'}
          statusText={totals.memberRepurchaseRate >= 38 ? '黏性高' : '待促活'}
        />
        <KpiCard
          title="营销活动综合 ROI"
          value={`${avgRoi}`}
          unit="倍"
          metricId="OPS-009"
          onInspectMetric={onInspectMetric}
          deltaLabel="车流进场"
          deltaValue={`${totals.carFlow}万车次`}
          isPositive={avgRoi >= 12}
          status={avgRoi >= 12 ? 'green' : avgRoi >= 8 ? 'amber' : 'red'}
          statusText={avgRoi >= 12 ? '高费效比' : '需优化'}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <QuickBiCard
          className="lg:col-span-7"
          title="月度客流规模与提袋率双轴趋势"
          subtitle="同时监测人流规模增长与成交转化率是否出现“虚胖背离”"
          metricId="OPS-001"
          onInspectMetric={onInspectMetric}
        >
          <EChartBox option={trafficTrendOption} height={265} />
        </QuickBiCard>

        <QuickBiCard
          className="lg:col-span-5"
          title="客流 → 消费 → 会员复购全链路漏斗"
          subtitle="直观定位各层级流失环节（进店→滞留→成交→会员→复购）"
          metricId="OPS-002"
          onInspectMetric={onInspectMetric}
        >
          <EChartBox option={funnelOption} height={265} />
        </QuickBiCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <QuickBiCard
          className="lg:col-span-5"
          title="营销活动费效比（ROI）气泡分布"
          subtitle="气泡大小表示 ROI 倍数，绿色 ≥12x、蓝色 8-12x、红色 <8x"
          metricId="OPS-009"
          onInspectMetric={onInspectMetric}
        >
          <EChartBox option={roiScatterOption} height={260} />
        </QuickBiCard>

        <QuickBiCard
          className="lg:col-span-7"
          title="会员等级销售贡献与复购率结构"
          subtitle="高阶会员（黑金/金卡）以少数人数贡献过半高复购销售额"
          metricId="OPS-006"
          onInspectMetric={onInspectMetric}
        >
          <EChartBox option={memberTierOption} height={260} />
        </QuickBiCard>
      </div>

      <QuickBiCard
        title="重点营销活动投入产出（ROI）明细台账"
        subtitle="按核销拉动销售与费效比复盘近期核心企划活动"
        metricId="OPS-009"
        onInspectMetric={onInspectMetric}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[12.5px]">
            <thead>
              <tr className="border-b border-qbi-border bg-[#F8FAFC] text-qbi-muted text-[11.5px]">
                <th className="py-2.5 px-3 font-medium">项目</th>
                <th className="py-2.5 px-3 font-medium">活动主题</th>
                <th className="py-2.5 px-2 font-medium">档期</th>
                <th className="py-2.5 px-2 font-medium">主投渠道</th>
                <th className="py-2.5 px-2 font-medium text-right">投入(万)</th>
                <th className="py-2.5 px-2 font-medium text-right">拉动销售(万)</th>
                <th className="py-2.5 px-2 font-medium text-right">带动客流(万)</th>
                <th className="py-2.5 px-2 font-medium text-right">新增会员</th>
                <th className="py-2.5 px-2 font-medium text-right">券核销率</th>
                <th className="py-2.5 px-2 font-medium text-right">活动 ROI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F2F5] tabular-nums">
              {filteredCampaigns.map((c) => (
                <tr key={c.id} className="hover:bg-[#F7FAFF]">
                  <td className="py-2.5 px-3 text-qbi-text">{c.mallName}</td>
                  <td className="py-2.5 px-3 font-semibold text-qbi-dark">{c.name}</td>
                  <td className="py-2.5 px-2 text-qbi-muted">{c.period}</td>
                  <td className="py-2.5 px-2 text-qbi-text">{c.channel}</td>
                  <td className="py-2.5 px-2 text-right">{c.budgetCost}</td>
                  <td className="py-2.5 px-2 text-right font-semibold text-qbi-dark">{c.drivenSales.toLocaleString()}</td>
                  <td className="py-2.5 px-2 text-right">{c.drivenFootfall}</td>
                  <td className="py-2.5 px-2 text-right">{c.newMembers.toLocaleString()}</td>
                  <td className="py-2.5 px-2 text-right">{c.couponRedemptionRate}%</td>
                  <td className="py-2.5 px-2 text-right">
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                        c.roi >= 12
                          ? 'bg-qbi-greenBg text-qbi-green'
                          : c.roi >= 8
                          ? 'bg-qbi-amberBg text-qbi-amber'
                          : 'bg-qbi-redBg text-qbi-red'
                      }`}
                    >
                      {c.roi}x
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </QuickBiCard>
    </div>
  );
};
