import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Bell,
  BookOpen,
  Building2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Filter,
  Landmark,
  LayoutDashboard,
  RotateCcw,
  Sparkles,
  Store,
  Users,
  X,
} from 'lucide-react';
import { AlertCenterDrawer } from './components/AlertCenterDrawer';
import { MetricInspectorDrawer } from './components/MetricInspectorDrawer';
import { TenantDetailDrawer } from './components/TenantDetailDrawer';
import { XiaoQDrawer } from './components/XiaoQDrawer';
import {
  CATEGORY_LIST,
  MALL_PROFILES,
  TENANTS,
  computeBusinessAlerts,
  getAggregatedDashboardData,
} from './data/mallData';
import { BlueprintPage } from './pages/BlueprintPage';
import { CommercialMgmtDashboard } from './pages/CommercialMgmtDashboard';
import { ExecutiveDashboard } from './pages/ExecutiveDashboard';
import { FinanceDashboard } from './pages/FinanceDashboard';
import { LeasingDashboard } from './pages/LeasingDashboard';
import { OperationsDashboard } from './pages/OperationsDashboard';
import {
  AgingBucket,
  CategoryName,
  CompareMode,
  ExpiryBucket,
  GlobalFilters,
  HealthQuadrant,
  MallId,
  PageId,
  TenantRecord,
  TimeRange,
} from './types/bi';

const INITIAL_FILTERS: GlobalFilters = {
  mallId: 'ALL',
  timeRange: 'YTD',
  category: 'ALL',
  compareMode: 'Budget',
  floor: null,
  healthQuadrant: null,
  expiryBucket: null,
  agingBucket: null,
};

interface NavItem {
  id: PageId;
  label: string;
  shortDesc: string;
  group: '总览' | '部门专题' | '方案与治理';
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'executive',
    label: '管理层驾驶舱',
    shortDesc: '总裁 / 项目总',
    group: '总览',
    icon: LayoutDashboard,
  },
  {
    id: 'operations',
    label: '运营层看板',
    shortDesc: '企划 / 客流 / 会员',
    group: '部门专题',
    icon: Users,
  },
  {
    id: 'commercial',
    label: '商管看板',
    shortDesc: '租售比 / 四象限 / 楼层',
    group: '部门专题',
    icon: Store,
  },
  {
    id: 'leasing',
    label: '招商看板',
    shortDesc: '出租率 / 到期 / 去化',
    group: '部门专题',
    icon: Compass,
  },
  {
    id: 'finance',
    label: '财务看板',
    shortDesc: 'NOI / 收缴 / 账龄',
    group: '部门专题',
    icon: Landmark,
  },
  {
    id: 'blueprint',
    label: '指标字典与蓝图',
    shortDesc: '口径中心 / Quick BI 架构',
    group: '方案与治理',
    icon: BookOpen,
  },
];

export function App() {
  const [activePage, setActivePage] = useState<PageId>('executive');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [filters, setFilters] = useState<GlobalFilters>(INITIAL_FILTERS);

  const [inspectedMetricId, setInspectedMetricId] = useState<string | null>(null);
  const [selectedTenant, setSelectedTenant] = useState<TenantRecord | null>(null);
  const [alertDrawerOpen, setAlertDrawerOpen] = useState(false);
  const [xiaoQOpen, setXiaoQOpen] = useState(false);

  const aggregatedData = useMemo(() => getAggregatedDashboardData(filters), [filters]);
  const alerts = useMemo(() => computeBusinessAlerts(filters), [filters]);
  const redAlertCount = useMemo(
    () => alerts.filter((a) => a.severity === 'red').length,
    [alerts]
  );

  const hasActiveLinkage =
    filters.mallId !== 'ALL' ||
    filters.category !== 'ALL' ||
    filters.floor !== null ||
    filters.healthQuadrant !== null ||
    filters.expiryBucket !== null ||
    filters.agingBucket !== null;

  const resetAllFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const handleNavigateFromAlert = (
    page: PageId,
    mallId: Exclude<MallId, 'ALL'>,
    tenantId?: string
  ) => {
    setActivePage(page);
    setFilters((prev) => ({ ...prev, mallId }));
    setAlertDrawerOpen(false);
    if (tenantId) {
      const found = TENANTS.find((t) => t.id === tenantId) ?? null;
      setSelectedTenant(found);
    }
  };

  const currentNav = NAV_ITEMS.find((n) => n.id === activePage)!;

  return (
    <div className="min-h-screen flex flex-col bg-qbi-bg text-qbi-dark">
      {/* 顶部 Quick BI 数据门户导航栏 */}
      <header className="h-[52px] bg-white border-b border-qbi-border px-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-qbi-primary flex items-center justify-center text-white shadow-sm">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="text-[14.5px] font-bold text-qbi-dark tracking-tight">
                  Quick BI
                </span>
                <span className="text-qbi-border">|</span>
                <span className="text-[13.5px] font-semibold text-qbi-dark truncate">
                  购物中心商业经营数据门户
                </span>
                <span className="px-1.5 py-0.5 rounded bg-qbi-primaryLight text-qbi-primary text-[10.5px] font-mono font-semibold">
                  v{__APP_VERSION__}
                </span>
              </div>
            </div>
          </div>
          <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#F2F3F5] text-[11px] text-qbi-text font-medium">
            <Building2 className="w-3 h-3 text-qbi-primary" />
            空间：华星商业集团 (4项目)
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <span className="hidden lg:inline-block text-[11.5px] text-qbi-muted">
            数据周期：2026-11 月结 (T+1 同步)
          </span>

          <button
            type="button"
            onClick={() => setAlertDrawerOpen(true)}
            className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-qbi-border bg-white hover:bg-[#FFF8F6] text-[12px] font-medium text-qbi-dark transition-colors"
          >
            <Bell className={`w-3.5 h-3.5 ${redAlertCount > 0 ? 'text-qbi-red' : 'text-qbi-muted'}`} />
            <span>预警中心</span>
            {alerts.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[10.5px] font-bold bg-qbi-red text-white tabular-nums">
                {alerts.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setXiaoQOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-gradient-to-r from-[#2E74FF] to-[#1A56DB] hover:opacity-95 text-white text-[12px] font-medium shadow-sm transition-opacity"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>智能小Q</span>
          </button>
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        {/* 左侧可折叠门户目录 */}
        <aside
          className={`bg-white border-r border-qbi-border flex flex-col justify-between transition-all duration-200 shrink-0 ${
            sidebarCollapsed ? 'w-[60px]' : 'w-[220px]'
          }`}
        >
          <div className="p-2.5 space-y-4 overflow-y-auto">
            {(['总览', '部门专题', '方案与治理'] as const).map((group) => {
              const items = NAV_ITEMS.filter((i) => i.group === group);
              return (
                <div key={group}>
                  {!sidebarCollapsed && (
                    <div className="px-2.5 mb-1.5 text-[11px] font-semibold text-qbi-muted uppercase tracking-wider">
                      {group}
                    </div>
                  )}
                  <div className="space-y-1">
                    {items.map((item) => {
                      const Icon = item.icon;
                      const active = activePage === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActivePage(item.id)}
                          title={sidebarCollapsed ? item.label : undefined}
                          className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-left transition-colors ${
                            active
                              ? 'bg-qbi-primaryLight text-qbi-primary font-semibold'
                              : 'text-qbi-text hover:bg-[#F7F8FA] hover:text-qbi-dark'
                          }`}
                        >
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              active ? 'text-qbi-primary' : 'text-qbi-muted'
                            }`}
                          />
                          {!sidebarCollapsed && (
                            <div className="min-w-0">
                              <div className="text-[13px] leading-tight truncate">{item.label}</div>
                              <div className="text-[10.5px] text-qbi-muted font-normal truncate mt-0.5">
                                {item.shortDesc}
                              </div>
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-2.5 border-t border-[#F0F2F5]">
            <button
              type="button"
              onClick={() => setSidebarCollapsed((v) => !v)}
              className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-md text-[12px] text-qbi-muted hover:bg-[#F4F6F9] hover:text-qbi-dark transition-colors"
            >
              {sidebarCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <>
                  <ChevronLeft className="w-4 h-4" />
                  <span>收起目录</span>
                </>
              )}
            </button>
          </div>
        </aside>

        {/* 主画布区 */}
        <main className="flex-1 min-w-0 flex flex-col">
          {/* 全局查询控件栏（Quick BI 经典白色筛选条） */}
          <div className="bg-white border-b border-qbi-border px-5 py-2.5 sticky top-[52px] z-20">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-qbi-dark mr-1">
                  <Filter className="w-3.5 h-3.5 text-qbi-primary" />
                  全局查询：
                </span>

                {/* 项目选择 */}
                <select
                  value={filters.mallId}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, mallId: e.target.value as MallId }))
                  }
                  className="px-2.5 py-1.5 text-[12px] rounded border border-qbi-border bg-[#FAFBFC] text-qbi-dark focus:outline-none focus:border-qbi-primary"
                >
                  <option value="ALL">集团全部项目 (4个标杆MALL)</option>
                  {MALL_PROFILES.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.stage})
                    </option>
                  ))}
                </select>

                {/* 时间周期 */}
                <div className="inline-flex rounded border border-qbi-border bg-[#FAFBFC] p-0.5 text-[12px]">
                  {(
                    [
                      { id: 'MTD', label: '当月(11月)' },
                      { id: 'QTD', label: '本季(Q4)' },
                      { id: 'YTD', label: '本年累计(1-11月)' },
                    ] as Array<{ id: TimeRange; label: string }>
                  ).map((tr) => (
                    <button
                      key={tr.id}
                      type="button"
                      onClick={() => setFilters((prev) => ({ ...prev, timeRange: tr.id }))}
                      className={`px-2.5 py-1 rounded transition-colors ${
                        filters.timeRange === tr.id
                          ? 'bg-qbi-primary text-white font-medium'
                          : 'text-qbi-text hover:text-qbi-dark'
                      }`}
                    >
                      {tr.label}
                    </button>
                  ))}
                </div>

                {/* 业态筛选 */}
                <select
                  value={filters.category}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, category: e.target.value as CategoryName }))
                  }
                  className="px-2.5 py-1.5 text-[12px] rounded border border-qbi-border bg-[#FAFBFC] text-qbi-dark focus:outline-none focus:border-qbi-primary"
                >
                  <option value="ALL">全部业态</option>
                  {CATEGORY_LIST.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>

                {/* 对比基准 */}
                <select
                  value={filters.compareMode}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      compareMode: e.target.value as CompareMode,
                    }))
                  }
                  className="px-2.5 py-1.5 text-[12px] rounded border border-qbi-border bg-[#FAFBFC] text-qbi-dark focus:outline-none focus:border-qbi-primary"
                >
                  <option value="Budget">对比口径：预算达成</option>
                  <option value="YoY">对比口径：去年同期</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                {hasActiveLinkage && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11.5px] font-medium text-qbi-primary bg-qbi-primaryLight hover:bg-blue-100 transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    重置全部联动
                  </button>
                )}
              </div>
            </div>

            {/* 局部图表联动提示芯片栏 */}
            {(filters.floor ||
              filters.healthQuadrant ||
              filters.expiryBucket ||
              filters.agingBucket) && (
              <div className="mt-2 pt-2 border-t border-[#F2F3F5] flex items-center gap-2 flex-wrap text-[11.5px]">
                <span className="text-qbi-muted">当前图表下钻/联动条件：</span>
                {filters.floor && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-qbi-primaryLight text-qbi-primary font-medium">
                    楼层：{filters.floor}
                    <button
                      type="button"
                      onClick={() => setFilters((p) => ({ ...p, floor: null }))}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.healthQuadrant && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-qbi-primaryLight text-qbi-primary font-medium">
                    象限：{filters.healthQuadrant}
                    <button
                      type="button"
                      onClick={() => setFilters((p) => ({ ...p, healthQuadrant: null }))}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.expiryBucket && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-qbi-primaryLight text-qbi-primary font-medium">
                    租约到期：{filters.expiryBucket}
                    <button
                      type="button"
                      onClick={() => setFilters((p) => ({ ...p, expiryBucket: null }))}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.agingBucket && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-qbi-primaryLight text-qbi-primary font-medium">
                    欠费账龄：{filters.agingBucket}
                    <button
                      type="button"
                      onClick={() => setFilters((p) => ({ ...p, agingBucket: null }))}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>
            )}
          </div>

          {/* 看板内容区 */}
          <div className="p-4 md:p-5 flex-1">
            <div className="mb-3.5 flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h1 className="text-[17px] font-bold text-qbi-dark flex items-center gap-2">
                  {currentNav.label}
                  <span className="text-[11.5px] font-normal px-2 py-0.5 rounded bg-white border border-qbi-border text-qbi-muted">
                    {currentNav.shortDesc}
                  </span>
                </h1>
              </div>
              <div className="text-[11.5px] text-qbi-muted">
                提示：点击指标卡右上角 <span className="font-semibold text-qbi-primary">?</span>{' '}
                可透视精确公式与 Quick BI 组件映射
              </div>
            </div>

            {activePage === 'executive' && (
              <ExecutiveDashboard
                filters={filters}
                data={aggregatedData}
                onInspectMetric={setInspectedMetricId}
                onSelectMall={(mallId) => setFilters((p) => ({ ...p, mallId }))}
                onSelectCategory={(category) => setFilters((p) => ({ ...p, category }))}
              />
            )}

            {activePage === 'operations' && (
              <OperationsDashboard
                filters={filters}
                data={aggregatedData}
                onInspectMetric={setInspectedMetricId}
              />
            )}

            {activePage === 'commercial' && (
              <CommercialMgmtDashboard
                filters={filters}
                data={aggregatedData}
                onInspectMetric={setInspectedMetricId}
                onSelectFloor={(floor: string | null) => setFilters((p) => ({ ...p, floor }))}
                onSelectQuadrant={(healthQuadrant: HealthQuadrant | null) =>
                  setFilters((p) => ({ ...p, healthQuadrant }))
                }
                onSelectTenant={setSelectedTenant}
              />
            )}

            {activePage === 'leasing' && (
              <LeasingDashboard
                filters={filters}
                data={aggregatedData}
                onInspectMetric={setInspectedMetricId}
                onSelectExpiryBucket={(expiryBucket: ExpiryBucket | null) =>
                  setFilters((p) => ({ ...p, expiryBucket }))
                }
                onSelectTenant={setSelectedTenant}
              />
            )}

            {activePage === 'finance' && (
              <FinanceDashboard
                filters={filters}
                data={aggregatedData}
                onInspectMetric={setInspectedMetricId}
                onSelectAgingBucket={(agingBucket: Exclude<AgingBucket, '无欠费'> | null) =>
                  setFilters((p) => ({ ...p, agingBucket }))
                }
                onSelectTenant={setSelectedTenant}
              />
            )}

            {activePage === 'blueprint' && (
              <BlueprintPage onInspectMetric={setInspectedMetricId} />
            )}
          </div>
        </main>
      </div>

      {/* 交互抽屉 */}
      <MetricInspectorDrawer
        metricId={inspectedMetricId}
        onClose={() => setInspectedMetricId(null)}
      />

      <TenantDetailDrawer
        tenant={selectedTenant}
        onClose={() => setSelectedTenant(null)}
      />

      <AlertCenterDrawer
        isOpen={alertDrawerOpen}
        alerts={alerts}
        onClose={() => setAlertDrawerOpen(false)}
        onNavigateAlert={handleNavigateFromAlert}
      />

      <XiaoQDrawer
        isOpen={xiaoQOpen}
        onClose={() => setXiaoQOpen(false)}
        activePage={activePage}
        filters={filters}
        data={aggregatedData}
      />
    </div>
  );
}

export default App;
