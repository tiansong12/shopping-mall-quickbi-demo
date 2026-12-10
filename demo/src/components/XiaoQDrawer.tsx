import React, { useState } from 'react';
import { Bot, Send, Sparkles, User, Wand2, X } from 'lucide-react';
import { AggregatedData, MALL_PROFILES, MARKETING_CAMPAIGNS, TENANTS } from '../data/mallData';
import { GlobalFilters, PageId } from '../types/bi';

interface XiaoQDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activePage: PageId;
  filters: GlobalFilters;
  data: AggregatedData;
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  bullets?: string[];
}

const PAGE_NAMES: Record<PageId, string> = {
  executive: '管理层驾驶舱',
  operations: '运营层看板（客流·会员·营销）',
  commercial: '商管看板（商户健康·楼层）',
  leasing: '招商看板（出租率·租约·去化）',
  finance: '财务看板（NOI·收缴·账龄）',
  blueprint: '指标字典与 Quick BI 实施蓝图',
};

const QUICK_PROMPTS = [
  '一键解读当前看板经营表现',
  '哪个项目 NOI 达成最差？原因是什么？',
  '当前高危租售比商户有哪些？',
  '未来 90 天内到期未锁定的铺位清单？',
  '欠费押金穿仓风险商户有哪些？',
  '近期营销活动哪场 ROI 最高？',
];

function buildPageDiagnostic(page: PageId, filters: GlobalFilters, data: AggregatedData): ChatMessage {
  const scopeLabel =
    filters.mallId === 'ALL'
      ? '集团全部 4 个项目'
      : MALL_PROFILES.find((m) => m.id === filters.mallId)?.name ?? filters.mallId;
  const rangeLabel =
    filters.timeRange === 'MTD' ? '2026年11月(当月)' : filters.timeRange === 'QTD' ? '2026 Q4(10-11月)' : '2026年1-11月累计';

  const { totals } = data;
  if (page === 'executive' || page === 'blueprint') {
    return {
      id: `ai-${Date.now()}`,
      role: 'assistant',
      content: `【智能小Q · ${PAGE_NAMES[page]}解读】基于当前筛选范围（${scopeLabel} · ${rangeLabel}）：`,
      bullets: [
        `核心业绩：全口径 GMV 达 ${(totals.gmv / 10000).toFixed(2)} 亿元（预算达成率 ${totals.gmvBudgetAchieve}%，同比 ${totals.gmvYoy >= 0 ? '+' : ''}${totals.gmvYoy}%）；NOI 实现 ${totals.noi.toLocaleString()} 万元，NOI Margin ${totals.noiMargin}%。`,
        `关键分化：上海星悦与深圳海汇保持高双位数利润达成；北京云尚受出租率下滑（91.2%）与能耗/营销成本偏高影响，NOI 达成率仅 91.8%，为当前首要督导项目。`,
        `行动建议：建议本周重点推进北京云尚 L2/L3 待定铺位去化，并严控逾期超过 90 天的重点欠费商户。`,
      ],
    };
  }
  if (page === 'operations') {
    const bestCamp = [...data.filteredCampaigns].sort((a, b) => b.roi - a.roi)[0];
    return {
      id: `ai-${Date.now()}`,
      role: 'assistant',
      content: `【智能小Q · 运营转化诊断】（${scopeLabel} · ${rangeLabel}）：`,
      bullets: [
        `客流与转化：进店客流 ${totals.footfall} 万人次（同比 ${totals.footfallYoy >= 0 ? '+' : ''}${totals.footfallYoy}%），平均提袋率 ${totals.bagRate}%，客单价 ${totals.avgTicket} 元。`,
        `结构提示：会员消费占比 ${totals.memberSalesRatio}%，季度复购率 ${totals.memberRepurchaseRate}%。若筛选成都天府悦荟，可见客流同比高增 +14.6% 但提袋率仅 21.4%，需通过小程序精准发券提升“逛→买”转化。`,
        bestCamp
          ? `标杆活动：${bestCamp.mallName}「${bestCamp.name}」实现 ROI ${bestCamp.roi} 倍（核销率 ${bestCamp.couponRedemptionRate}%），建议向低 ROI 项目复制推广。`
          : '建议提高私域券核销门槛，淘汰 ROI < 8 倍的低效活动。',
      ],
    };
  }
  if (page === 'commercial') {
    const highRisk = data.filteredTenants.filter((t) => t.healthQuadrant === '高危预警');
    return {
      id: `ai-${Date.now()}`,
      role: 'assistant',
      content: `【智能小Q · 商管健康诊断】（${scopeLabel}）：`,
      bullets: [
        `全局健康度：样本商户平均销售坪效 ${totals.avgSalesPerSqm.toLocaleString()} 元/㎡/月，综合租售比 ${totals.avgOcr}%。`,
        `四象限预警：当前筛选范围内共有 ${highRisk.length} 家「高危预警」商户（低坪效 + 租售比 >18%）以及 ${totals.posAnomalyCount} 家连续 3 日 POS 上报异常商户。`,
        `空间冷热：L1 首层与 B1 客流密集，L3/L5 客流衰减较明显；建议将 L3 亲子/体验打卡点与 L5 餐饮晚市联动导流。`,
      ],
    };
  }
  if (page === 'leasing') {
    const due90 = data.filteredTenants.filter((t) => t.daysToExpire <= 90 && t.renewalStatus !== '已锁定续签');
    return {
      id: `ai-${Date.now()}`,
      role: 'assistant',
      content: `【智能小Q · 招商租约诊断】（${scopeLabel}）：`,
      bullets: [
        `出租规模：当前综合出租率 ${totals.occupancyRate}%（空置率 ${totals.vacancyRate}%），提成租金占总租金比例 ${totals.commissionShare}%，续签租金平均变动 ${totals.avgReversionRate >= 0 ? '+' : ''}${totals.avgReversionRate}%。`,
        `到期风险：90 天内到期且未锁定续签/替补的重点铺位共 ${due90.length} 家，需在 T-90 红线前锁定签约或替补定铺。`,
        `去化效率：当前待租空铺平均空置 ${totals.avgVacantDays} 天，北京云尚 L2/L3 存在超 90 天长空置单元，建议加快品牌储备转化。`,
      ],
    };
  }
  return {
    id: `ai-${Date.now()}`,
    role: 'assistant',
    content: `【智能小Q · 财务与现金流诊断】（${scopeLabel} · ${rangeLabel}）：`,
    bullets: [
      `收益质量：营业总收入 ${totals.revenue.toLocaleString()} 万元，运营成本 ${totals.opCost.toLocaleString()} 万元，最终实现 NOI ${totals.noi.toLocaleString()} 万元（多经收入占比 ${totals.diversifiedShare}%）。`,
      `现金流回款：当期费用收缴率 ${totals.collectionRate}%，期末累计欠费 ${totals.totalAr} 万元，其中 90 天以上高龄欠费 ${totals.arOver90} 万元（占比 ${totals.arOver90Ratio}%）。`,
      `穿仓防线：当前欠费商户平均押金覆盖率 ${totals.avgDepositCoverage} 倍，个别高龄欠费商户覆盖率已跌破 1.0 倍，须立即启动法务保全。`,
    ],
  };
}

function answerQuestion(question: string, filters: GlobalFilters, data: AggregatedData, activePage: PageId): ChatMessage {
  const q = question.toLowerCase();
  if (q.includes('解读') || q.includes('总结') || q.includes('汇报')) {
    return buildPageDiagnostic(activePage, filters, data);
  }
  if (q.includes('noi') || q.includes('最差') || q.includes('利润')) {
    const ranked = [...MALL_PROFILES]
      .map((m) => {
        const noi = m.monthly.reduce((s, r) => s + r.noi, 0);
        const budget = m.monthly.reduce((s, r) => s + r.noiBudget, 0);
        return { name: m.shortName, achieve: Number(((noi / budget) * 100).toFixed(1)), noi };
      })
      .sort((a, b) => a.achieve - b.achieve);
    return {
      id: `ai-${Date.now()}`,
      role: 'assistant',
      content: '各项目本年累计 NOI 预算达成率由低到高排序如下：',
      bullets: ranked.map(
        (r, i) =>
          `${i + 1}. ${r.name}：NOI ${r.noi.toLocaleString()} 万元，预算达成率 ${r.achieve}%${
            r.achieve < 95 ? '（落后预警：主因出租率低于92%且运营成本超预算4.5%）' : '（达标）'
          }`
      ),
    };
  }
  if (q.includes('租售比') || q.includes('高危') || q.includes('四象限')) {
    const list = TENANTS.filter(
      (t) =>
        (filters.mallId === 'ALL' || t.mallId === filters.mallId) &&
        (t.healthQuadrant === '高危预警' || t.ocr > 18)
    ).sort((a, b) => b.ocr - a.ocr);
    return {
      id: `ai-${Date.now()}`,
      role: 'assistant',
      content: `当前范围共有 ${list.length} 家高租售比/高危预警商户（按租售比降序）：`,
      bullets: list.slice(0, 5).map(
        (t) =>
          `${t.mallName} ${t.brand}（${t.unitNo}）：租售比 ${t.ocr}%，月坪效 ${t.salesPerSqm} 元/㎡，象限「${t.healthQuadrant}」`
      ),
    };
  }
  if (q.includes('到期') || q.includes('90天') || q.includes('续签')) {
    const list = TENANTS.filter(
      (t) =>
        (filters.mallId === 'ALL' || t.mallId === filters.mallId) &&
        t.daysToExpire <= 90 &&
        t.renewalStatus !== '已锁定续签'
    ).sort((a, b) => a.daysToExpire - b.daysToExpire);
    return {
      id: `ai-${Date.now()}`,
      role: 'assistant',
      content: `未来 90 天内到期且尚未锁定续签的重点铺位共 ${list.length} 家：`,
      bullets: list.slice(0, 6).map(
        (t) =>
          `剩余 ${t.daysToExpire} 天 · ${t.mallName} ${t.brand}（${t.unitNo}，${t.area}㎡）：当前状态「${t.renewalStatus}」`
      ),
    };
  }
  if (q.includes('欠费') || q.includes('押金') || q.includes('穿仓') || q.includes('账龄')) {
    const list = TENANTS.filter(
      (t) => (filters.mallId === 'ALL' || t.mallId === filters.mallId) && t.arAmount > 0
    ).sort((a, b) => a.depositCoverage - b.depositCoverage);
    return {
      id: `ai-${Date.now()}`,
      role: 'assistant',
      content: `当前累计逾期欠费 ${data.totals.totalAr} 万元，押金覆盖率最低的高风险商户如下：`,
      bullets: list.slice(0, 5).map(
        (t) =>
          `${t.mallName} ${t.brand}：欠费 ${t.arAmount}万（账龄 ${t.arDays}天），押金 ${t.deposit}万，覆盖率 ${t.depositCoverage}x ${
            t.depositCoverage < 1 ? '⚠️ 已穿仓' : ''
          }`
      ),
    };
  }
  if (q.includes('roi') || q.includes('活动') || q.includes('营销')) {
    const list = [...MARKETING_CAMPAIGNS].sort((a, b) => b.roi - a.roi);
    return {
      id: `ai-${Date.now()}`,
      role: 'assistant',
      content: '近两月营销活动费效比（ROI）榜单 Top 4：',
      bullets: list.slice(0, 4).map(
        (c) =>
          `${c.mallName}「${c.name}」：投入 ${c.budgetCost}万 → 拉动销售 ${c.drivenSales}万，ROI ${c.roi} 倍（核销率 ${c.couponRedemptionRate}%）`
      ),
    };
  }

  return buildPageDiagnostic(activePage, filters, data);
}

export const XiaoQDrawer: React.FC<XiaoQDrawerProps> = ({
  isOpen,
  onClose,
  activePage,
  filters,
  data,
}) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      role: 'assistant',
      content:
        '你好！我是 Quick BI 智能小Q。我已经连接当前购物中心数仓语义模型（支持项目、楼层、业态、租售比、NOI、欠费账龄等口径问数），你可以点击下方快捷问题或直接提问。',
    },
  ]);

  if (!isOpen) return null;

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };
    const reply = answerQuestion(trimmed, filters, data, activePage);
    setMessages((prev) => [...prev, userMsg, reply]);
    setInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/25 backdrop-blur-[1px]">
      <div className="w-full max-w-md bg-white h-full shadow-2xl border-l border-qbi-border flex flex-col">
        <div className="px-5 py-4 border-b border-qbi-border flex items-center justify-between bg-gradient-to-r from-[#2E74FF] to-[#1A56DB] text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-[15px] font-bold">Quick BI 智能小Q</h2>
              <p className="text-[11px] text-blue-100">AI 对话式问数 · 看板自动诊断</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/80 hover:bg-white/15 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 py-2.5 bg-[#F7FAFF] border-b border-qbi-border flex items-center justify-between">
          <span className="text-[11.5px] text-qbi-text truncate">
            当前上下文：<strong className="text-qbi-dark">{PAGE_NAMES[activePage]}</strong>
          </span>
          <button
            type="button"
            onClick={() => handleSend('一键解读当前看板经营表现')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-qbi-primary text-white text-[11.5px] font-medium hover:bg-qbi-primaryHover shrink-0"
          >
            <Wand2 className="w-3 h-3" />
            一键解读
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#F8FAFC]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === 'assistant'
                    ? 'bg-qbi-primary text-white'
                    : 'bg-[#E5E8EF] text-qbi-dark'
                }`}
              >
                {msg.role === 'assistant' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>
              <div
                className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-[12.5px] leading-relaxed shadow-sm ${
                  msg.role === 'assistant'
                    ? 'bg-white border border-qbi-border text-qbi-dark'
                    : 'bg-qbi-primary text-white'
                }`}
              >
                <div>{msg.content}</div>
                {msg.bullets && msg.bullets.length > 0 && (
                  <ul className="mt-2 space-y-1.5 border-t border-[#F0F2F5] pt-2 text-[12px] text-qbi-text">
                    {msg.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-qbi-primary font-bold">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="p-3 border-t border-qbi-border bg-white space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.slice(0, 4).map((qp) => (
              <button
                key={qp}
                type="button"
                onClick={() => handleSend(qp)}
                className="px-2.5 py-1 rounded-full text-[11px] bg-[#F4F6F9] hover:bg-qbi-primaryLight hover:text-qbi-primary text-qbi-text border border-qbi-border transition-colors"
              >
                {qp}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="问小Q：例如“高危租售比商户有哪些？”"
              className="flex-1 px-3 py-2 text-[12.5px] rounded-lg border border-qbi-border focus:outline-none focus:border-qbi-primary bg-[#FAFBFC]"
            />
            <button
              type="submit"
              className="p-2 rounded-lg bg-qbi-primary text-white hover:bg-qbi-primaryHover transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
