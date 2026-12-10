import React, { useMemo, useState } from 'react';
import type { EChartsOption } from 'echarts';
import { Search } from 'lucide-react';
import { EChartBox } from '../components/EChartBox';
import { KpiCard } from '../components/KpiCard';
import { QuickBiCard } from '../components/QuickBiCard';
import { AggregatedData, CATEGORY_BENCHMARK_SALES_PER_SQM, OCR_WARNING_LINE } from '../data/mallData';
import { GlobalFilters, HealthQuadrant, TenantRecord } from '../types/bi';

interface CommercialMgmtDashboardProps {
  filters: GlobalFilters;
  data: AggregatedData;
  onInspectMetric: (metricId: string) => void;
  onSelectFloor: (floor: string | null) => void;
  onSelectQuadrant: (q: HealthQuadrant | null) => void;
  onSelectTenant: (tenant: TenantRecord) => void;
}

const QUADRANT_COLORS: Record<HealthQuadrant, string> = {
  明星商户: '#00B42A',
  潜力培育: '#2E74FF',
  关注承压: '#FF7D00',
  高危预警: '#F53F3F',
};

export const CommercialMgmtDashboard: React.FC<CommercialMgmtDashboardProps> = ({
  filters,
  data,
  onInspectMetric,
  onSelectFloor,
  onSelectQuadrant,
  onSelectTenant,
}) => {
  const [searchText, setSearchText] = useState('');
  const { totals, filteredTenants, floorStats, categoryStats } = data;

  const avgBenchSales = useMemo(() => {
    if (filters.category !== 'ALL') {
      return CATEGORY_BENCHMARK_SALES_PER_SQM[filters.category];
    }
    return 2400;
  }, [filters.category]);

  const quadrantOption: EChartsOption = useMemo(() => {
    const groups: HealthQuadrant[] = ['明星商户', '潜力培育', '关注承压', '高危预警'];
    return {
      tooltip: {
        trigger: 'item',
        formatter: (raw: unknown) => {
          const p = raw as { data?: { tenant?: TenantRecord } };
          const t = p.data?.tenant;
          if (!t) return '';
          return `<b>${t.brand}</b> (${t.mallName} · ${t.unitNo})<br/>业态：${t.category} | 面积：${t.area}㎡<br/>销售坪效：<b>${t.salesPerSqm} 元/㎡</b><br/>综合租售比：<b>${t.ocr}%</b><br/>健康评级：${t.healthQuadrant}<br/><span style="color:#2E74FF">点击圆点查看 360° 诊断档案</span>`;
        },
      },
      legend: { data: groups, top: 0, textStyle: { fontSize: 11 } },
      grid: { top: 36, right: 24, bottom: 38, left: 54 },
      xAxis: {
        type: 'value',
        name: '月销售坪效 (元/㎡/月)',
        nameLocation: 'middle',
        nameGap: 24,
        nameTextStyle: { color: '#86909C', fontSize: 11 },
        splitLine: { lineStyle: { color: '#F2F3F5' } },
        axisLabel: { color: '#86909C', fontSize: 11 },
      },
      yAxis: {
        type: 'value',
        name: '综合租售比 (%)',
        max: (val) => Math.max(28, Math.ceil(val.max + 2)),
        nameTextStyle: { color: '#86909C', fontSize: 11 },
        splitLine: { lineStyle: { color: '#F2F3F5' } },
        axisLabel: { color: '#86909C', fontSize: 11, formatter: '{value}%' },
      },
      series: groups.map((q) => ({
        name: q,
        type: 'scatter',
        symbolSize: (val: number[]) => Math.max(10, Math.min(24, Math.sqrt(val[2] || 150) * 0.65)),
        itemStyle: { color: QUADRANT_COLORS[q], opacity: 0.88 },
        data: filteredTenants
          .filter((t) => t.healthQuadrant === q)
          .map((t) => ({
            value: [t.salesPerSqm, t.ocr, t.area],
            tenant: t,
          })),
        markLine:
          q === '高危预警'
            ? {
                silent: true,
                symbol: 'none',
                lineStyle: { type: 'dashed', color: '#86909C' },
                data: [
                  {
                    yAxis: OCR_WARNING_LINE,
                    label: { formatter: `租售比警戒线 ${OCR_WARNING_LINE}%`, position: 'insideEndTop', fontSize: 10 },
                  },
                  {
                    xAxis: avgBenchSales,
                    label: { formatter: `坪效基准 ${avgBenchSales}`, position: 'insideEndTop', fontSize: 10 },
                  },
                ],
              }
            : undefined,
      })),
    };
  }, [filteredTenants, avgBenchSales]);

  const floorOption: EChartsOption = useMemo(() => {
    return {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      legend: { data: ['月销售坪效 (元/㎡)', '客流留存率 vs L1 (%)'], top: 0, textStyle: { fontSize: 11 } },
      grid: { top: 36, right: 44, bottom: 26, left: 52 },
      xAxis: {
        type: 'category',
        data: floorStats.map((f) => f.floor),
        axisLine: { lineStyle: { color: '#E5E8EF' } },
        axisLabel: { color: '#4E5969', fontSize: 12 },
      },
      yAxis: [
        {
          type: 'value',
          name: '元/㎡',
          nameTextStyle: { color: '#86909C', fontSize: 11 },
          splitLine: { lineStyle: { color: '#F2F3F5' } },
          axisLabel: { color: '#86909C', fontSize: 11 },
        },
        {
          type: 'value',
          name: '留存%',
          max: 110,
          nameTextStyle: { color: '#86909C', fontSize: 11 },
          splitLine: { show: false },
          axisLabel: { color: '#86909C', fontSize: 11, formatter: '{value}%' },
        },
      ],
      series: [
        {
          name: '月销售坪效 (元/㎡)',
          type: 'bar',
          barWidth: 22,
          data: floorStats.map((f) => ({
            value: f.salesPerSqm,
            floorName: f.floor,
            itemStyle: {
              color:
                filters.floor && filters.floor !== f.floor
                  ? '#CBD5E1'
                  : '#2E74FF',
              borderRadius: [4, 4, 0, 0],
            },
          })),
        },
        {
          name: '客流留存率 vs L1 (%)',
          type: 'line',
          yAxisIndex: 1,
          symbolSize: 7,
          lineStyle: { color: '#FF7D00', width: 2.5 },
          itemStyle: { color: '#FF7D00' },
          data: floorStats.map((f) => f.retentionRate),
        },
      ],
    };
  }, [floorStats, filters.floor]);

  const scissorsOption: EChartsOption = useMemo(() => {
    return {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      legend: { data: ['计租面积占比 (%)', '租金贡献占比 (%)'], top: 0, textStyle: { fontSize: 11 } },
      grid: { top: 34, right: 16, bottom: 26, left: 42 },
      xAxis: {
        type: 'category',
        data: categoryStats.map((c) => c.category),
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
          name: '计租面积占比 (%)',
          type: 'bar',
          barWidth: 16,
          itemStyle: { color: '#94A3B8', borderRadius: [3, 3, 0, 0] },
          data: categoryStats.map((c) => c.areaShare),
        },
        {
          name: '租金贡献占比 (%)',
          type: 'bar',
          barWidth: 16,
          itemStyle: { color: '#2E74FF', borderRadius: [3, 3, 0, 0] },
          data: categoryStats.map((c) => c.rentShare),
        },
      ],
    };
  }, [categoryStats]);

  const searchedTenants = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return [...filteredTenants]
      .filter((t) => !q || t.brand.toLowerCase().includes(q) || t.unitNo.toLowerCase().includes(q))
      .sort((a, b) => b.ocr - a.ocr);
  }, [filteredTenants, searchText]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KpiCard
          title="商户平均销售坪效"
          value={totals.avgSalesPerSqm.toLocaleString()}
          unit="元/㎡/月"
          metricId="EXE-004"
          onInspectMetric={onInspectMetric}
          deltaLabel="样本商户"
          deltaValue={`${filteredTenants.length} 家`}
          isPositive={true}
          status={totals.avgSalesPerSqm >= 1800 ? 'green' : 'amber'}
          statusText={totals.avgSalesPerSqm >= 1800 ? '坪效良好' : '培育提升'}
        />
        <KpiCard
          title="综合租售比 (OCR)"
          value={`${totals.avgOcr}`}
          unit="%"
          metricId="CMG-001"
          onInspectMetric={onInspectMetric}
          deltaLabel="警戒红线"
          deltaValue={`${OCR_WARNING_LINE}%`}
          isPositiveGood={false}
          isPositive={totals.avgOcr > OCR_WARNING_LINE}
          status={totals.avgOcr <= 15 ? 'green' : totals.avgOcr <= 18 ? 'amber' : 'red'}
          statusText={totals.avgOcr <= 15 ? '承压健康' : '偏高关注'}
        />
        <KpiCard
          title="高危预警象限商户"
          value={`${totals.highRiskTenantCount}`}
          unit="家"
          metricId="CMG-004"
          onInspectMetric={onInspectMetric}
          deltaLabel="高危占比"
          deltaValue={`${filteredTenants.length ? Math.round((totals.highRiskTenantCount / filteredTenants.length) * 100) : 0}%`}
          isPositiveGood={false}
          isPositive={totals.highRiskTenantCount > 2}
          status={totals.highRiskTenantCount <= 2 ? 'green' : totals.highRiskTenantCount <= 5 ? 'amber' : 'red'}
          statusText={totals.highRiskTenantCount > 5 ? '红灯预警' : '重点帮扶'}
        />
        <KpiCard
          title="POS 连续异常/零报"
          value={`${totals.posAnomalyCount}`}
          unit="家"
          metricId="CMG-007"
          onInspectMetric={onInspectMetric}
          deltaLabel="监控门槛"
          deltaValue="≥3天零交易"
          isPositiveGood={false}
          isPositive={totals.posAnomalyCount > 0}
          status={totals.posAnomalyCount === 0 ? 'green' : totals.posAnomalyCount <= 2 ? 'amber' : 'red'}
          statusText={totals.posAnomalyCount === 0 ? '回传正常' : '防跑单核查'}
        />
      </div>

      {/* 四象限散点图 + 楼层冷热 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <QuickBiCard
          className="lg:col-span-7"
          title="商户健康度四象限矩阵（坪效 × 租售比）"
          subtitle="点击任意商户散点弹出 360° 诊断档案；点击图例/下方胶囊快速按象限筛选"
          metricId="CMG-004"
          onInspectMetric={onInspectMetric}
          linkageLabel={filters.healthQuadrant ? `象限：${filters.healthQuadrant}` : null}
          onClearLinkage={() => onSelectQuadrant(null)}
          headerExtra={
            <div className="hidden sm:flex items-center gap-1">
              {(['明星商户', '潜力培育', '关注承压', '高危预警'] as HealthQuadrant[]).map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => onSelectQuadrant(filters.healthQuadrant === q ? null : q)}
                  className={`px-2 py-0.5 rounded text-[11px] font-medium border transition-colors ${
                    filters.healthQuadrant === q
                      ? 'bg-qbi-primary text-white border-qbi-primary'
                      : 'bg-[#F8FAFC] text-qbi-text border-qbi-border hover:bg-[#EEF3FF]'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          }
        >
          <EChartBox
            option={quadrantOption}
            height={300}
            onChartClick={(raw) => {
              const p = raw as { data?: { tenant?: TenantRecord } };
              if (p?.data?.tenant) {
                onSelectTenant(p.data.tenant);
              }
            }}
          />
        </QuickBiCard>

        <div className="lg:col-span-5 space-y-4">
          <QuickBiCard
            title="楼层 B1-L5 坪效与客流留存率"
            subtitle="点击楼层柱条联动过滤下方商户台账"
            metricId="CMG-005"
            onInspectMetric={onInspectMetric}
            linkageLabel={filters.floor ? `楼层：${filters.floor}` : null}
            onClearLinkage={() => onSelectFloor(null)}
          >
            <EChartBox
              option={floorOption}
              height={160}
              onChartClick={(raw) => {
                const p = raw as { data?: { floorName?: string } };
                if (p?.data?.floorName) {
                  onSelectFloor(filters.floor === p.data.floorName ? null : p.data.floorName);
                }
              }}
            />
          </QuickBiCard>

          <QuickBiCard
            title="业态面积占用 vs 租金贡献剪刀差"
            subtitle="精品零售剪刀差为正，主力店承担引流基座"
            metricId="CMG-006"
            onInspectMetric={onInspectMetric}
          >
            <EChartBox option={scissorsOption} height={150} />
          </QuickBiCard>
        </div>
      </div>

      {/* 商户健康度分级明细台账 */}
      <QuickBiCard
        title="重点商户营运健康度与帮扶台账"
        subtitle="默认按租售比降序排列，点击任意商户行可弹出 360° 经营档案与帮扶建议"
        metricId="CMG-001"
        onInspectMetric={onInspectMetric}
        headerExtra={
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-qbi-muted absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="搜索品牌/铺位号..."
              className="pl-7 pr-3 py-1 text-[12px] border border-qbi-border rounded-md bg-[#FAFBFC] focus:outline-none focus:border-qbi-primary w-44"
            />
          </div>
        }
      >
        <div className="overflow-x-auto max-h-[340px]">
          <table className="w-full text-left border-collapse text-[12.5px]">
            <thead className="sticky top-0 bg-[#F8FAFC] z-10">
              <tr className="border-b border-qbi-border text-qbi-muted text-[11.5px]">
                <th className="py-2.5 px-3 font-medium">品牌名称 / 铺位</th>
                <th className="py-2.5 px-2 font-medium">项目</th>
                <th className="py-2.5 px-2 font-medium">业态</th>
                <th className="py-2.5 px-2 font-medium text-right">面积(㎡)</th>
                <th className="py-2.5 px-2 font-medium text-right">月销(万)</th>
                <th className="py-2.5 px-2 font-medium text-right">销售坪效</th>
                <th className="py-2.5 px-2 font-medium text-right">综合租售比</th>
                <th className="py-2.5 px-2 font-medium text-center">POS监控</th>
                <th className="py-2.5 px-2 font-medium text-center">四象限诊断</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F2F5] tabular-nums">
              {searchedTenants.map((t) => (
                <tr
                  key={t.id}
                  onClick={() => onSelectTenant(t)}
                  className="hover:bg-[#F7FAFF] cursor-pointer transition-colors"
                >
                  <td className="py-2 px-3">
                    <div className="font-semibold text-qbi-dark">{t.brand}</div>
                    <div className="text-[11px] text-qbi-muted">
                      {t.unitNo} · {t.rentType}
                    </div>
                  </td>
                  <td className="py-2 px-2 text-qbi-text">{t.mallName.slice(0, 4)}</td>
                  <td className="py-2 px-2 text-qbi-text">{t.category}</td>
                  <td className="py-2 px-2 text-right">{t.area}</td>
                  <td className="py-2 px-2 text-right font-medium">{t.monthlySales}</td>
                  <td className="py-2 px-2 text-right">{t.salesPerSqm.toLocaleString()} 元/㎡</td>
                  <td
                    className={`py-2 px-2 text-right font-bold ${
                      t.ocr > OCR_WARNING_LINE ? 'text-qbi-red' : 'text-qbi-dark'
                    }`}
                  >
                    {t.ocr}%
                  </td>
                  <td className="py-2 px-2 text-center">
                    {t.posAnomalyDays >= 3 ? (
                      <span className="px-1.5 py-0.5 rounded text-[11px] font-semibold bg-qbi-redBg text-qbi-red">
                        断报 {t.posAnomalyDays}天
                      </span>
                    ) : (
                      <span className="text-[11px] text-qbi-green">正常</span>
                    )}
                  </td>
                  <td className="py-2 px-2 text-center">
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                        t.healthQuadrant === '明星商户'
                          ? 'bg-qbi-greenBg text-qbi-green'
                          : t.healthQuadrant === '潜力培育'
                          ? 'bg-qbi-primaryLight text-qbi-primary'
                          : t.healthQuadrant === '关注承压'
                          ? 'bg-qbi-amberBg text-qbi-amber'
                          : 'bg-qbi-redBg text-qbi-red'
                      }`}
                    >
                      {t.healthQuadrant}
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
