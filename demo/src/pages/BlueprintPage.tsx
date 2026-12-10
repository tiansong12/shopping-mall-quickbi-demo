import React, { useMemo, useState } from 'react';
import { ArrowRight, Bell, CheckCircle2, Database, Layers, Lock, Search, Sparkles } from 'lucide-react';
import { QuickBiCard } from '../components/QuickBiCard';
import { METRIC_LIST } from '../data/metricDictionary';

interface BlueprintPageProps {
  onInspectMetric: (metricId: string) => void;
}

const DOMAINS = ['全部', '管理层', '运营层', '商管', '招商', '财务'] as const;

const RLS_MATRIX = [
  { role: '集团高管 / 总部企划·资管·财务', scope: '全部 4 个购物中心（SH/SZ/BJ/CD）', floorAccess: '全楼层', sensitiveFields: '完整可见（含投资回报与成本）', tagRule: "mall_code IN ('ALL')" },
  { role: '项目总经理 / 项目副总', scope: '仅所辖单项目（如 SH-01）', floorAccess: '本场 B1-L5', sensitiveFields: '完整可见本场 NOI 与预算', tagRule: "mall_code = $user.mall_id" },
  { role: '商管营运督导 / 楼层主管', scope: '本场 + 所辖楼层（如 L1-L2）', floorAccess: '授权楼层', sensitiveFields: '隐藏投资成本，可见销售/租售比', tagRule: "mall_code = $mall AND floor IN $floors" },
  { role: '招商经理 / 商业租赁专员', scope: '本场全部铺位及储备库', floorAccess: '全楼层', sensitiveFields: '可见租金/租期，脱敏运营成本', tagRule: "mall_code = $user.mall_id" },
  { role: '项目财务专员', scope: '本场应收/实收/账龄台账', floorAccess: '全楼层', sensitiveFields: '完整财务收支与押金台账', tagRule: "mall_code = $user.mall_id" },
];

export const BlueprintPage: React.FC<BlueprintPageProps> = ({ onInspectMetric }) => {
  const [selectedDomain, setSelectedDomain] = useState<(typeof DOMAINS)[number]>('全部');
  const [search, setSearch] = useState('');

  const filteredMetrics = useMemo(() => {
    const q = search.trim().toLowerCase();
    return METRIC_LIST.filter((m) => {
      if (selectedDomain !== '全部' && m.domain !== selectedDomain) return false;
      if (
        q &&
        !m.name.toLowerCase().includes(q) &&
        !m.id.toLowerCase().includes(q) &&
        !m.formula.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedDomain, search]);

  return (
    <div className="space-y-4">
      {/* 数仓到 Quick BI 架构流水线 */}
      <QuickBiCard
        title="购物中心数仓 → Quick BI 全链路落地架构"
        subtitle="以星型宽表（DWS）+ Quick 引擎抽取加速 + 门户语义治理，支撑毫秒级下钻与小Q问数"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-stretch">
          <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-qbi-border">
            <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-qbi-dark">
              <Database className="w-4 h-4 text-qbi-muted" />
              1. 多源异构 ODS/DWD
            </div>
            <ul className="mt-2 space-y-1 text-[11.5px] text-qbi-text">
              <li>• POS 收银与团购核销流水</li>
              <li>• 客流分析仪 & 智慧停车道闸</li>
              <li>• CRM 会员积分与卡券核销</li>
              <li>• 明源/用友租赁合同与财务 ERP</li>
            </ul>
          </div>

          <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-qbi-border relative">
            <div className="hidden md:flex absolute -left-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border border-qbi-border items-center justify-center z-10">
              <ArrowRight className="w-3 h-3 text-qbi-primary" />
            </div>
            <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-qbi-dark">
              <Layers className="w-4 h-4 text-qbi-primary" />
              2. 五张 DWS 轻度汇总宽表
            </div>
            <ul className="mt-2 space-y-1 text-[11.5px] text-qbi-text font-mono text-[11px]">
              <li>• dws_mall_daily_ops_wide</li>
              <li>• dws_tenant_monthly_health_wide</li>
              <li>• dws_lease_contract_risk_wide</li>
              <li>• dws_finance_noi_ar_wide</li>
              <li>• dws_marketing_campaign_wide</li>
            </ul>
          </div>

          <div className="p-3.5 rounded-lg bg-qbi-primaryLight/45 border border-[#C6DBFF] relative">
            <div className="hidden md:flex absolute -left-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border border-qbi-border items-center justify-center z-10">
              <ArrowRight className="w-3 h-3 text-qbi-primary" />
            </div>
            <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-qbi-primary">
              <Sparkles className="w-4 h-4" />
              3. Quick BI 语义数据集
            </div>
            <ul className="mt-2 space-y-1 text-[11.5px] text-[#1D3975]">
              <li>• 统一计算字段：租售比 / NOI / 收缴率</li>
              <li>• 层级钻取：集团→项目→楼层→铺位</li>
              <li>• Quick 引擎抽取加速（响应 &lt; 1.5s）</li>
              <li>• 智能小Q 业务同义词与阈值标注</li>
            </ul>
          </div>

          <div className="p-3.5 rounded-lg bg-[#F0FDF4] border border-[#BBF7D0] relative">
            <div className="hidden md:flex absolute -left-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border border-qbi-border items-center justify-center z-10">
              <ArrowRight className="w-3 h-3 text-qbi-green" />
            </div>
            <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-qbi-green">
              <Bell className="w-4 h-4" />
              4. 门户呈现与主动告警
            </div>
            <ul className="mt-2 space-y-1 text-[11.5px] text-[#14532D]">
              <li>• 5 大角色数据门户 + 移动端日报</li>
              <li>• 每日 09:30 推送 POS 连续零报异常</li>
              <li>• 每周一推送 T-90 到期未锁铺位</li>
              <li>• 押金覆盖 &lt; 1.0x 实时飞书/钉钉告警</li>
            </ul>
          </div>
        </div>
      </QuickBiCard>

      {/* 可检索指标字典 */}
      <QuickBiCard
        title="全口径指标字典与计算逻辑中心"
        subtitle="全站统一口径治理，点击任意一行可在右侧抽屉查看详细红绿灯阈值与 Quick BI 实施 Tip"
        headerExtra={
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 bg-[#F4F6F9] p-0.5 rounded-md">
              {DOMAINS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDomain(d)}
                  className={`px-2.5 py-1 rounded text-[11.5px] font-medium transition-colors ${
                    selectedDomain === d
                      ? 'bg-white text-qbi-primary shadow-sm'
                      : 'text-qbi-text hover:text-qbi-dark'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-qbi-muted absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="检索指标名称/公式..."
                className="pl-7 pr-3 py-1 text-[12px] border border-qbi-border rounded-md bg-[#FAFBFC] focus:outline-none focus:border-qbi-primary w-48"
              />
            </div>
          </div>
        }
      >
        <div className="overflow-x-auto max-h-[380px]">
          <table className="w-full text-left border-collapse text-[12.5px]">
            <thead className="sticky top-0 bg-[#F8FAFC] z-10">
              <tr className="border-b border-qbi-border text-qbi-muted text-[11.5px]">
                <th className="py-2.5 px-3 font-medium">编码</th>
                <th className="py-2.5 px-2 font-medium">业务域</th>
                <th className="py-2.5 px-2 font-medium">指标名称</th>
                <th className="py-2.5 px-2 font-medium">精确计算公式</th>
                <th className="py-2.5 px-2 font-medium">绿灯标准</th>
                <th className="py-2.5 px-2 font-medium">DWS 数据表</th>
                <th className="py-2.5 px-2 font-medium">Quick BI 组件</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F2F5]">
              {filteredMetrics.map((m) => (
                <tr
                  key={m.id}
                  onClick={() => onInspectMetric(m.id)}
                  className="hover:bg-[#F7FAFF] cursor-pointer transition-colors"
                >
                  <td className="py-2.5 px-3 font-mono text-[11.5px] font-semibold text-qbi-primary">
                    {m.id}
                  </td>
                  <td className="py-2.5 px-2">
                    <span className="px-2 py-0.5 rounded bg-[#F2F3F5] text-qbi-text text-[11px] font-medium">
                      {m.domain}
                    </span>
                  </td>
                  <td className="py-2.5 px-2 font-semibold text-qbi-dark whitespace-nowrap">
                    {m.name}
                  </td>
                  <td className="py-2.5 px-2 text-qbi-text max-w-md">{m.formula}</td>
                  <td className="py-2.5 px-2 text-qbi-green font-medium whitespace-nowrap">
                    {m.thresholdGreen}
                  </td>
                  <td className="py-2.5 px-2 font-mono text-[11px] text-qbi-muted whitespace-nowrap">
                    {m.sourceTable}
                  </td>
                  <td className="py-2.5 px-2 text-[11.5px] text-qbi-text whitespace-nowrap">
                    {m.quickBiComponent}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </QuickBiCard>

      {/* RLS 行级权限矩阵 */}
      <QuickBiCard
        title="Quick BI 行级权限（RLS）与组织隔离策略矩阵"
        subtitle="基于标签权限动态过滤数据行，同一套门户看板支撑集团、项目总与楼层督导千人千面隔离访问"
        headerExtra={
          <span className="inline-flex items-center gap-1 text-[11.5px] text-qbi-green font-medium">
            <Lock className="w-3.5 h-3.5" />
            支持企业微信/钉钉组织架构自动同步
          </span>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[12.5px]">
            <thead>
              <tr className="border-b border-qbi-border bg-[#F8FAFC] text-qbi-muted text-[11.5px]">
                <th className="py-2.5 px-3 font-medium">角色岗位</th>
                <th className="py-2.5 px-2 font-medium">项目可见范围</th>
                <th className="py-2.5 px-2 font-medium">空间权限</th>
                <th className="py-2.5 px-2 font-medium">敏感指标列权限</th>
                <th className="py-2.5 px-2 font-medium">Quick BI RLS 过滤表达式</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F2F5]">
              {RLS_MATRIX.map((r) => (
                <tr key={r.role} className="hover:bg-[#F7FAFF]">
                  <td className="py-2.5 px-3 font-semibold text-qbi-dark flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-qbi-primary shrink-0" />
                    {r.role}
                  </td>
                  <td className="py-2.5 px-2 text-qbi-text">{r.scope}</td>
                  <td className="py-2.5 px-2 text-qbi-text">{r.floorAccess}</td>
                  <td className="py-2.5 px-2 text-qbi-text">{r.sensitiveFields}</td>
                  <td className="py-2.5 px-2 font-mono text-[11.5px] text-qbi-primary">{r.tagRule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </QuickBiCard>
    </div>
  );
};
