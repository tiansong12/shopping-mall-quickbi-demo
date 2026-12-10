export type PageId =
  | 'executive'
  | 'operations'
  | 'commercial'
  | 'leasing'
  | 'finance'
  | 'blueprint';

export type MallId = 'ALL' | 'SH-01' | 'SZ-01' | 'BJ-01' | 'CD-01';
export type TimeRange = 'MTD' | 'QTD' | 'YTD';
export type CategoryName =
  | 'ALL'
  | '精品零售'
  | '餐饮美食'
  | '娱乐体验'
  | '生活配套'
  | '主力店';
export type CompareMode = 'YoY' | 'Budget';

export type HealthQuadrant = '明星商户' | '潜力培育' | '关注承压' | '高危预警';
export type ExpiryBucket = '≤30天' | '31-90天' | '91-180天' | '181-365天' | '>365天';
export type AgingBucket = '无欠费' | '0-30天' | '31-60天' | '61-90天' | '90天+';
export type TrafficLight = 'green' | 'amber' | 'red';

export interface GlobalFilters {
  mallId: MallId;
  timeRange: TimeRange;
  category: CategoryName;
  compareMode: CompareMode;
  floor: string | null;
  healthQuadrant: HealthQuadrant | null;
  expiryBucket: ExpiryBucket | null;
  agingBucket: Exclude<AgingBucket, '无欠费'> | null;
}

export interface MallMonthlyRecord {
  month: string; // '2026-01' ... '2026-11'
  monthLabel: string; // '1月' ... '11月'
  gmv: number; // 万元
  gmvBudget: number; // 万元
  gmvLastYear: number; // 万元
  revenue: number; // 营业总收入(万元)
  rentFixed: number; // 固定租金(万元)
  rentCommission: number; // 提成租金(万元)
  propertyFee: number; // 物管费(万元)
  diversifiedIncome: number; // 多种经营(万元)
  opCost: number; // 运营成本(万元)
  costBudget: number; // 成本预算(万元)
  noi: number; // NOI(万元)
  noiBudget: number; // NOI预算(万元)
  noiLastYear: number; // 去年NOI(万元)
  footfall: number; // 客流(万人次)
  footfallLastYear: number;
  carFlow: number; // 车流(万车次)
  transactions: number; // 有效交易笔数(万笔)
  memberSalesRatio: number; // 会员消费占比(%)
  memberRepurchaseRate: number; // 会员复购率(%)
  activeMembers: number; // 月活会员(万人)
  occupancyRate: number; // 出租率(%)
  collectionRate: number; // 当期收缴率(%)
  receivable: number; // 当期应收(万元)
  collected: number; // 当期实收(万元)
}

export interface MallProfile {
  id: Exclude<MallId, 'ALL'>;
  name: string;
  shortName: string;
  region: string;
  city: string;
  stage: '成熟期' | '成长期' | '培育期';
  openYears: number;
  gfa: number; // 总建筑面积(㎡)
  gla: number; // 可出租面积(㎡)
  investCost: number; // 总投资成本(亿元)
  parkingSpaces: number;
  manager: string;
  monthly: MallMonthlyRecord[];
}

export interface TenantRecord {
  id: string;
  mallId: Exclude<MallId, 'ALL'>;
  mallName: string;
  brand: string;
  unitNo: string;
  floor: 'B1' | 'L1' | 'L2' | 'L3' | 'L4' | 'L5';
  category: Exclude<CategoryName, 'ALL'>;
  subCategory: string;
  area: number; // 计租面积(㎡)
  monthlySales: number; // 月销售额(万元)
  monthlyRent: number; // 月固定+提成租金(万元)
  monthlyMgmtFee: number; // 月物管费(万元)
  rentType: '固定租金' | '两者取高' | '纯提成';
  commissionRate: number; // 提成扣率(%)
  salesPerSqm: number; // 月销售坪效(元/㎡)
  rentPerSqm: number; // 月租金坪效(元/㎡)
  ocr: number; // 综合租售比(%)
  healthQuadrant: HealthQuadrant;
  daysToExpire: number;
  expiryBucket: ExpiryBucket;
  leaseEndDate: string;
  renewalStatus: '已锁定续签' | '谈判中' | '待定/调改' | '正常履约';
  reversionRate: number; // 预计/已签续约涨跌幅(%)
  arAmount: number; // 逾期欠费金额(万元)
  arDays: number; // 最大账龄天数
  agingBucket: AgingBucket;
  deposit: number; // 实缴押金(万元)
  depositCoverage: number; // 押金风险覆盖率(倍)
  posAnomalyDays: number; // 连续零交易/异常天数
  monthlyTrend: number[]; // 近6个月销售额(万元)
}

export interface MarketingCampaign {
  id: string;
  mallId: Exclude<MallId, 'ALL'>;
  mallName: string;
  name: string;
  period: string;
  channel: string;
  budgetCost: number; // 投入费用(万元)
  drivenSales: number; // 拉动销售额(万元)
  drivenFootfall: number; // 带动客流(万人次)
  newMembers: number; // 新增会员(人)
  couponRedemptionRate: number; // 核销率(%)
  roi: number; // 费效比(倍)
}

export interface VacantUnit {
  id: string;
  mallId: Exclude<MallId, 'ALL'>;
  mallName: string;
  unitNo: string;
  floor: string;
  area: number;
  targetCategory: Exclude<CategoryName, 'ALL'>;
  vacantDays: number;
  expectedRentPerSqm: number;
  stage: '品牌储备' | '带看洽谈' | '定铺审批' | '合同签约';
  candidateBrand: string;
  owner: string;
}

export interface MetricDefinition {
  id: string;
  name: string;
  domain: '管理层' | '运营层' | '商管' | '招商' | '财务';
  unit: string;
  formula: string;
  definition: string;
  dimensions: string[];
  thresholdGreen: string;
  thresholdAmber: string;
  thresholdRed: string;
  sourceTable: string;
  quickBiComponent: string;
  quickBiTip: string;
}

export interface BusinessAlert {
  id: string;
  severity: 'red' | 'amber';
  domain: '管理层' | '运营层' | '商管' | '招商' | '财务';
  targetPage: PageId;
  mallId: Exclude<MallId, 'ALL'>;
  mallName: string;
  title: string;
  detail: string;
  metricValue: string;
  actionSuggestion: string;
  tenantId?: string;
}
