import React, { useMemo } from 'react';
import type { EChartsOption } from 'echarts';
import { EChartBox } from '../components/EChartBox';
import { KpiCard } from '../components/KpiCard';
import { QuickBiCard } from '../components/QuickBiCard';
import { AggregatedData, MALL_PROFILES } from '../data/mallData';
import { CategoryName, GlobalFilters, MallId } from '../types/bi';

interface ExecutiveDashboardProps {
  filters: GlobalFilters;
  data: AggregatedData;
  onInspectMetric: (metricId: string) => void;
  onSelectMall: (mallId: MallId) => void;
  onSelectCategory: (cat: CategoryName) => void;
}

export const ExecutiveDashboard: React.FC<ExecutiveDashboardProps> = ({
  filters,
  data,
  onInspectMetric,
  onSelectMall,
  onSelectCategory,
}) => {
  const { totals, monthlySeries, categoryStats } = data;
  const isYoy = filters.compareMode === 'YoY';

  // 各项目对比数据（始终展示4项目方便集团横向PK，当前选中项目高亮）
  const mallComparison = useMemo(() => {
    return MALL_PROFILES.map((m) => {
      const slice =
        filters.timeRange === 'MTD'
          ? m.monthly.slice(-1)
          : filters.timeRange === 'QTD'
          ? m.monthly.slice(-2)
          : m.monthly;
      const gmv = slice.reduce((s, r) => s + r.gmv, 0);
      const noi = slice.reduce((s, r) => s + r.noi, 0);
      const noiBudget = slice.reduce((s, r) => s + r.noiBudget, 0);
      const revenue = slice.reduce((s, r) => s + r.revenue, 0);
      const footfall = Number(slice.reduce((s, r) => s + r.footfall, 0).toFixed(1));
      const latest = slice[slice.length - 1];
      const achieve = Number(((noi / (noiBudget || 1)) * 100).toFixed(1));
      const margin = Number(((noi / (revenue || 1)) * 100).toFixed(1));
      const monthsCount = slice.length || 1;
      const yieldRate = Number((((((noi / monthsCount) * 12) / 10000) / m.investCost) * 100).toFixed(2));
      return {
        id: m.id,
        name: m.shortName,
        fullName: m.name,
        region: m.region,
        stage: m.stage,
        manager: m.manager,
        gmv,
        noi,
        achieve,
        margin,
        occupancy: latest.occupancyRate,
        collection: latest.collectionRate,
        footfall,
        yieldRate,
      };
    });
  }, [filters.timeRange]);

  const mallCompareOption: EChartsOption = useMemo(() => {
    return {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      legend: { data: ['实际 NOI (万元)', 'NOI 预算达成率 (%)'], top: 0, textStyle: { fontSize: 11 } },
      grid: { top: 36, right: 48, bottom: 28, left: 52 },
      xAxis: {
        type: 'category',
        data: mallComparison.map((m) => m.name),
        axisLine: { lineStyle: { color: '#E5E8EF' } },
        axisLabel: { color: '#4E5969', fontSize: 12 },
      },
      yAxis: [
        {
          type: 'value',
          name: '万元',
          nameTextStyle: { color: '#86909C', fontSize: 11 },
          splitLine: { lineStyle: { color: '#F2F3F5' } },
          axisLabel: { color: '#86909C', fontSize: 11 },
        },
        {
          type: 'value',
          name: '达成率%',
          min: 80,
          max: 115,
          nameTextStyle: { color: '#86909C', fontSize: 11 },
          splitLine: { show: false },
          axisLabel: { color: '#86909C', fontSize: 11, formatter: '{value}%' },
        },
      ],
      series: [
        {
          name: '实际 NOI (万元)',
          type: 'bar',
          barWidth: 28,
          data: mallComparison.map((m) => ({
            value: m.noi,
            mallId: m.id,
            itemStyle: {
              color:
                filters.mallId !== 'ALL' && filters.mallId !== m.id
                  ? '#CBD5E1'
                  : m.achieve < 95
                  ? '#F53F3F'
                  : '#2E74FF',
              borderRadius: [4, 4, 0, 0],
            },
          })),
        },
        {
          name: 'NOI 预算达成率 (%)',
          type: 'line',
          yAxisIndex: 1,
          symbolSize: 8,
          lineStyle: { color: '#00B42A', width: 2.5 },
          itemStyle: { color: '#00B42A' },
          data: mallComparison.map((m) => m.achieve),
          markLine: {
            silent: true,
            symbol: 'none',
            lineStyle: { type: 'dashed', color: '#FF7D00' },
            label: { formatter: '100%达标线', fontSize: 10, color: '#FF7D00' },
            data: [{ yAxis: 100 }],
          },
        },
      ],
    };
  }, [mallComparison, filters.mallId]);

  const trendOption: EChartsOption = useMemo(() => {
    const gmvValues = monthlySeries.map((m) => m.gmv);
    const compareValues = monthlySeries.map((m) => (isYoy ? m.gmvLastYear : m.gmvBudget));
    const noiMarginValues = monthlySeries.map((m) =>
      Number(((m.noi / (m.revenue || 1)) * 100).toFixed(1))
    );

    return {
      tooltip: { trigger: 'axis' },
      legend: {
        data: ['本期 GMV (万元)', isYoy ? '去年同期 GMV' : '预算目标 GMV', 'NOI Margin (%)'],
        top: 0,
        textStyle: { fontSize: 11 },
      },
      grid: { top: 36, right: 48, bottom: 26, left: 56 },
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
          nameTextStyle: { color: '#86909C', fontSize: 11 },
          splitLine: { lineStyle: { color: '#F2F3F5' } },
          axisLabel: { color: '#86909C', fontSize: 11 },
        },
        {
          type: 'value',
          name: '利润率%',
          min: 45,
          max: 72,
          nameTextStyle: { color: '#86909C', fontSize: 11 },
          splitLine: { show: false },
          axisLabel: { color: '#86909C', fontSize: 11, formatter: '{value}%' },
        },
      ],
      series: [
        {
          name: '本期 GMV (万元)',
          type: 'bar',
          barWidth: 16,
          itemStyle: { color: '#2E74FF', borderRadius: [3, 3, 0, 0] },
          data: gmvValues,
        },
        {
          name: isYoy ? '去年同期 GMV' : '预算目标 GMV',
          type: 'bar',
          barWidth: 12,
          itemStyle: { color: '#D0DCEB', borderRadius: [3, 3, 0, 0] },
          data: compareValues,
        },
        {
          name: 'NOI Margin (%)',
          type: 'line',
          yAxisIndex: 1,
          smooth: true,
          symbolSize: 6,
          lineStyle: { color: '#00B42A', width: 2.5 },
          itemStyle: { color: '#00B42A' },
          data: noiMarginValues,
        },
      ],
    };
  }, [monthlySeries, isYoy]);

  const categoryDonutOption: EChartsOption = useMemo(() => {
    const colors = ['#2E74FF', '#00B42A', '#FF7D00', '#722ED1', '#14C9C9'];
    return {
      tooltip: { trigger: 'item', formatter: '{b}<br/>租金贡献：{c}万元 ({d}%)' },
      legend: { bottom: 0, textStyle: { fontSize: 11, color: '#4E5969' } },
      series: [
        {
          name: '业态租金贡献',
          type: 'pie',
          radius: ['46%', '70%'],
          center: ['50%', '43%'],
          avoidLabelOverlap: true,
          itemStyle: { borderRadius: 4, borderColor: '#fff', borderWidth: 2 },
          label: { formatter: '{b}\n{d}%', fontSize: 11 },
          data: categoryStats.map((c, idx) => ({
            name: c.category,
            value: c.revenue,
            itemStyle: {
              color: colors[idx % colors.length],
              opacity: filters.category === 'ALL' || filters.category === c.category ? 1 : 0.3,
            },
          })),
        },
      ],
    };
  }, [categoryStats, filters.category]);

  return (
    <div className="space-y-4">
      {/* KPI 第一排 */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        <KpiCard
          title="全口径销售额 (GMV)"
          value={(totals.gmv / 10000).toFixed(2)}
          unit="亿元"
          metricId="EXE-001"
          onInspectMetric={onInspectMetric}
          deltaLabel={isYoy ? '同比' : '预算达成'}
          deltaValue={
            isYoy
              ? `${totals.gmvYoy >= 0 ? '+' : ''}${totals.gmvYoy}%`
              : `${totals.gmvBudgetAchieve}%`
          }
          isPositive={isYoy ? totals.gmvYoy >= 0 : totals.gmvBudgetAchieve >= 100}
          status={totals.gmvBudgetAchieve >= 100 ? 'green' : totals.gmvBudgetAchieve >= 92 ? 'amber' : 'red'}
          statusText={totals.gmvBudgetAchieve >= 100 ? '超预算' : '关注追赶'}
          progressPercent={totals.gmvBudgetAchieve}
        />
        <KpiCard
          title="净营业收入 (NOI)"
          value={totals.noi.toLocaleString()}
          unit="万元"
          metricId="FIN-001"
          onInspectMetric={onInspectMetric}
          deltaLabel={isYoy ? '同比' : '预算达成'}
          deltaValue={
            isYoy
              ? `${totals.noiYoy >= 0 ? '+' : ''}${totals.noiYoy}%`
              : `${totals.noiBudgetAchieve}%`
          }
          isPositive={isYoy ? totals.noiYoy >= 0 : totals.noiBudgetAchieve >= 100}
          status={totals.noiBudgetAchieve >= 100 ? 'green' : totals.noiBudgetAchieve >= 93 ? 'amber' : 'red'}
          statusText={totals.noiBudgetAchieve >= 100 ? '达标' : '缺口预警'}
          progressPercent={totals.noiBudgetAchieve}
        />
        <KpiCard
          title="NOI 利润率"
          value={`${totals.noiMargin}`}
          unit="%"
          metricId="FIN-002"
          onInspectMetric={onInspectMetric}
          deltaLabel="目标基准"
          deltaValue="60.0%"
          isPositive={totals.noiMargin >= 60}
          status={totals.noiMargin >= 60 ? 'green' : totals.noiMargin >= 52 ? 'amber' : 'red'}
          statusText={totals.noiMargin >= 60 ? '优秀' : '承压'}
        />
        <KpiCard
          title="GLA 综合出租率"
          value={`${totals.occupancyRate}`}
          unit="%"
          metricId="LSE-001"
          onInspectMetric={onInspectMetric}
          deltaLabel="空置面积"
          deltaValue={`${Math.round((totals.gla * totals.vacancyRate) / 100).toLocaleString()}㎡`}
          isPositiveGood={false}
          isPositive={totals.vacancyRate > 5}
          status={totals.occupancyRate >= 95 ? 'green' : totals.occupancyRate >= 92 ? 'amber' : 'red'}
          statusText={totals.occupancyRate >= 95 ? '健康' : totals.occupancyRate >= 92 ? '偏低' : '红灯'}
          progressPercent={totals.occupancyRate}
        />
        <KpiCard
          title="在营销售坪效"
          value={totals.avgSalesPerSqm.toLocaleString()}
          unit="元/㎡/月"
          metricId="EXE-004"
          onInspectMetric={onInspectMetric}
          deltaLabel="综合租售比"
          deltaValue={`${totals.avgOcr}%`}
          isPositiveGood={false}
          isPositive={totals.avgOcr > 16}
          status={totals.avgSalesPerSqm >= 1800 ? 'green' : 'amber'}
          statusText={totals.avgSalesPerSqm >= 1800 ? '高效产出' : '待提升'}
        />
        <KpiCard
          title="年化投资回报率"
          value={`${totals.annualizedYield}`}
          unit="%"
          metricId="EXE-006"
          onInspectMetric={onInspectMetric}
          deltaLabel="总进店客流"
          deltaValue={`${totals.footfall}万`}
          isPositive={totals.footfallYoy >= 0}
          status={totals.annualizedYield >= 6.5 ? 'green' : totals.annualizedYield >= 5.0 ? 'amber' : 'red'}
          statusText={totals.annualizedYield >= 6.5 ? '超资本化率' : '培育爬坡'}
        />
      </div>

      {/* 第二排：多项目对比 + 月度趋势 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <QuickBiCard
          className="lg:col-span-5"
          title="多项目 NOI 与预算达成对比"
          subtitle="点击项目柱条可一键联动切换/下钻至单项目视角"
          metricId="FIN-001"
          onInspectMetric={onInspectMetric}
          linkageLabel={filters.mallId !== 'ALL' ? `已联动：${filters.mallId}` : null}
          onClearLinkage={() => onSelectMall('ALL')}
        >
          <EChartBox
            option={mallCompareOption}
            height={275}
            onChartClick={(raw) => {
              const p = raw as { data?: { mallId?: MallId } };
              if (p?.data?.mallId) {
                onSelectMall(filters.mallId === p.data.mallId ? 'ALL' : p.data.mallId);
              }
            }}
          />
        </QuickBiCard>

        <QuickBiCard
          className="lg:col-span-7"
          title="月度 GMV 经营趋势与 NOI Margin 走势"
          subtitle="展示 2026年 1-11月全量商业走势（受顶部项目/业态筛选实时驱动）"
          metricId="EXE-001"
          onInspectMetric={onInspectMetric}
        >
          <EChartBox option={trendOption} height={275} />
        </QuickBiCard>
      </div>

      {/* 第三排：业态营收结构 + 综合红黑榜 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <QuickBiCard
          className="lg:col-span-4"
          title="业态租金贡献结构"
          subtitle="点击饼图切片可联动过滤全门户业态维度"
          metricId="EXE-002"
          onInspectMetric={onInspectMetric}
          linkageLabel={filters.category !== 'ALL' ? `已联动：${filters.category}` : null}
          onClearLinkage={() => onSelectCategory('ALL')}
        >
          <EChartBox
            option={categoryDonutOption}
            height={265}
            onChartClick={(raw) => {
              const p = raw as { name?: string };
              if (p?.name) {
                const cat = p.name as CategoryName;
                onSelectCategory(filters.category === cat ? 'ALL' : cat);
              }
            }}
          />
        </QuickBiCard>

        <QuickBiCard
          className="lg:col-span-8"
          title="集团各项目经营综合红黑榜"
          subtitle="点击任意项目行快速切换为单项目穿透模式"
          metricId="EXE-006"
          onInspectMetric={onInspectMetric}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[12.5px]">
              <thead>
                <tr className="border-b border-qbi-border bg-[#F8FAFC] text-qbi-muted text-[11.5px]">
                  <th className="py-2.5 px-3 font-medium">项目名称 / 阶段</th>
                  <th className="py-2.5 px-2 font-medium text-right">GMV(万)</th>
                  <th className="py-2.5 px-2 font-medium text-right">NOI(万)</th>
                  <th className="py-2.5 px-2 font-medium text-right">NOI达成</th>
                  <th className="py-2.5 px-2 font-medium text-right">NOI Margin</th>
                  <th className="py-2.5 px-2 font-medium text-right">出租率</th>
                  <th className="py-2.5 px-2 font-medium text-right">收缴率</th>
                  <th className="py-2.5 px-2 font-medium text-right">年化回报</th>
                  <th className="py-2.5 px-2 font-medium text-center">综合评级</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F2F5] tabular-nums">
                {mallComparison.map((m) => {
                  const selected = filters.mallId === m.id;
                  const status =
                    m.achieve >= 100 && m.occupancy >= 95
                      ? 'green'
                      : m.achieve < 93 || m.occupancy < 92
                      ? 'red'
                      : 'amber';
                  return (
                    <tr
                      key={m.id}
                      onClick={() => onSelectMall(selected ? 'ALL' : m.id)}
                      className={`cursor-pointer transition-colors ${
                        selected ? 'bg-qbi-primaryLight/70' : 'hover:bg-[#F7FAFF]'
                      }`}
                    >
                      <td className="py-2.5 px-3">
                        <div className="font-semibold text-qbi-dark flex items-center gap-1.5">
                          {m.fullName}
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-normal bg-[#F2F3F5] text-qbi-text">
                            {m.stage}
                          </span>
                        </div>
                        <div className="text-[11px] text-qbi-muted">
                          {m.region} · 项目总：{m.manager}
                        </div>
                      </td>
                      <td className="py-2.5 px-2 text-right font-medium">
                        {m.gmv.toLocaleString()}
                      </td>
                      <td className="py-2.5 px-2 text-right font-semibold text-qbi-dark">
                        {m.noi.toLocaleString()}
                      </td>
                      <td
                        className={`py-2.5 px-2 text-right font-semibold ${
                          m.achieve >= 100
                            ? 'text-qbi-green'
                            : m.achieve >= 95
                            ? 'text-qbi-amber'
                            : 'text-qbi-red'
                        }`}
                      >
                        {m.achieve}%
                      </td>
                      <td className="py-2.5 px-2 text-right">{m.margin}%</td>
                      <td
                        className={`py-2.5 px-2 text-right font-medium ${
                          m.occupancy >= 95
                            ? 'text-qbi-green'
                            : m.occupancy >= 92
                            ? 'text-qbi-amber'
                            : 'text-qbi-red'
                        }`}
                      >
                        {m.occupancy}%
                      </td>
                      <td
                        className={`py-2.5 px-2 text-right font-medium ${
                          m.collection >= 98
                            ? 'text-qbi-green'
                            : m.collection >= 96
                            ? 'text-qbi-amber'
                            : 'text-qbi-red'
                        }`}
                      >
                        {m.collection}%
                      </td>
                      <td className="py-2.5 px-2 text-right font-medium">{m.yieldRate}%</td>
                      <td className="py-2.5 px-2 text-center">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[11px] font-semibold ${
                            status === 'green'
                              ? 'bg-qbi-greenBg text-qbi-green'
                              : status === 'amber'
                              ? 'bg-qbi-amberBg text-qbi-amber'
                              : 'bg-qbi-redBg text-qbi-red'
                          }`}
                        >
                          {status === 'green' ? '标杆绿灯' : status === 'amber' ? '关注黄灯' : '重点督导'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </QuickBiCard>
      </div>
    </div>
  );
};
