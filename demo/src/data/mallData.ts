import {
  AgingBucket,
  BusinessAlert,
  CategoryName,
  ExpiryBucket,
  GlobalFilters,
  HealthQuadrant,
  MallId,
  MallMonthlyRecord,
  MallProfile,
  MarketingCampaign,
  TenantRecord,
  VacantUnit,
} from '../types/bi';

export const CATEGORY_LIST: Exclude<CategoryName, 'ALL'>[] = [
  '精品零售',
  '餐饮美食',
  '娱乐体验',
  '生活配套',
  '主力店',
];

export const FLOOR_LIST: Array<'B1' | 'L1' | 'L2' | 'L3' | 'L4' | 'L5'> = [
  'B1',
  'L1',
  'L2',
  'L3',
  'L4',
  'L5',
];

const SEASONALITY = [1.08, 1.02, 0.91, 0.94, 1.09, 0.97, 1.04, 1.06, 0.95, 1.15, 1.07];
const MONTH_LABELS = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月'];

interface MallBaseSeed {
  id: Exclude<MallId, 'ALL'>;
  name: string;
  shortName: string;
  region: string;
  city: string;
  stage: '成熟期' | '成长期' | '培育期';
  openYears: number;
  gfa: number;
  gla: number;
  investCost: number;
  parkingSpaces: number;
  manager: string;
  baseGmv: number;
  gmvBudgetRatio: number;
  gmvYoyGrowth: number;
  baseRevenue: number;
  fixedRentShare: number;
  commissionShare: number;
  mgmtFeeShare: number;
  diversifiedShare: number;
  baseOpCost: number;
  costBudgetRatio: number;
  noiBudgetRatio: number;
  noiYoyGrowth: number;
  baseFootfall: number;
  footfallYoyGrowth: number;
  bagRate: number; // 提袋率(%)
  avgTicket: number; // 客单价(元)
  memberSalesRatio: number;
  memberRepurchaseRate: number;
  baseOccupancy: number;
  baseCollectionRate: number;
}

const MALL_SEEDS: MallBaseSeed[] = [
  {
    id: 'SH-01',
    name: '上海星悦万象广场',
    shortName: '上海星悦',
    region: '华东区域',
    city: '上海',
    stage: '成熟期',
    openYears: 6.2,
    gfa: 245000,
    gla: 158000,
    investCost: 48.5,
    parkingSpaces: 2100,
    manager: '陈明远',
    baseGmv: 34200,
    gmvBudgetRatio: 1.042,
    gmvYoyGrowth: 0.086,
    baseRevenue: 4380,
    fixedRentShare: 0.57,
    commissionShare: 0.14,
    mgmtFeeShare: 0.2,
    diversifiedShare: 0.09,
    baseOpCost: 1520,
    costBudgetRatio: 0.97,
    noiBudgetRatio: 1.055,
    noiYoyGrowth: 0.094,
    baseFootfall: 238,
    footfallYoyGrowth: 0.072,
    bagRate: 28.6,
    avgTicket: 502,
    memberSalesRatio: 52.4,
    memberRepurchaseRate: 43.8,
    baseOccupancy: 97.4,
    baseCollectionRate: 99.2,
  },
  {
    id: 'SZ-01',
    name: '深圳湾海汇城',
    shortName: '深圳海汇',
    region: '华南区域',
    city: '深圳',
    stage: '成长期',
    openYears: 4.1,
    gfa: 210000,
    gla: 136000,
    investCost: 39.2,
    parkingSpaces: 1850,
    manager: '林致远',
    baseGmv: 27600,
    gmvBudgetRatio: 1.018,
    gmvYoyGrowth: 0.112,
    baseRevenue: 3420,
    fixedRentShare: 0.58,
    commissionShare: 0.13,
    mgmtFeeShare: 0.21,
    diversifiedShare: 0.08,
    baseOpCost: 1310,
    costBudgetRatio: 0.99,
    noiBudgetRatio: 1.024,
    noiYoyGrowth: 0.128,
    baseFootfall: 214,
    footfallYoyGrowth: 0.098,
    bagRate: 29.8,
    avgTicket: 433,
    memberSalesRatio: 48.6,
    memberRepurchaseRate: 41.2,
    baseOccupancy: 95.8,
    baseCollectionRate: 98.7,
  },
  {
    id: 'BJ-01',
    name: '北京云尚国际中心',
    shortName: '北京云尚',
    region: '华北区域',
    city: '北京',
    stage: '成熟期',
    openYears: 5.5,
    gfa: 228000,
    gla: 142000,
    investCost: 44.0,
    parkingSpaces: 1680,
    manager: '周维新',
    baseGmv: 21800,
    gmvBudgetRatio: 0.914,
    gmvYoyGrowth: -0.032,
    baseRevenue: 3060,
    fixedRentShare: 0.65,
    commissionShare: 0.07,
    mgmtFeeShare: 0.22,
    diversifiedShare: 0.06,
    baseOpCost: 1340,
    costBudgetRatio: 1.045,
    noiBudgetRatio: 0.918,
    noiYoyGrowth: -0.058,
    baseFootfall: 162,
    footfallYoyGrowth: -0.041,
    bagRate: 24.1,
    avgTicket: 558,
    memberSalesRatio: 41.5,
    memberRepurchaseRate: 35.4,
    baseOccupancy: 91.2,
    baseCollectionRate: 94.8,
  },
  {
    id: 'CD-01',
    name: '成都天府悦荟',
    shortName: '成都悦荟',
    region: '西南区域',
    city: '成都',
    stage: '培育期',
    openYears: 1.6,
    gfa: 192000,
    gla: 124000,
    investCost: 29.5,
    parkingSpaces: 1520,
    manager: '张思琪',
    baseGmv: 18400,
    gmvBudgetRatio: 0.968,
    gmvYoyGrowth: 0.168,
    baseRevenue: 2240,
    fixedRentShare: 0.6,
    commissionShare: 0.1,
    mgmtFeeShare: 0.22,
    diversifiedShare: 0.08,
    baseOpCost: 1020,
    costBudgetRatio: 1.025,
    noiBudgetRatio: 0.952,
    noiYoyGrowth: 0.142,
    baseFootfall: 196,
    footfallYoyGrowth: 0.146,
    bagRate: 21.4,
    avgTicket: 438,
    memberSalesRatio: 36.2,
    memberRepurchaseRate: 31.6,
    baseOccupancy: 93.5,
    baseCollectionRate: 96.9,
  },
];

function buildMonthlyRecords(seed: MallBaseSeed): MallMonthlyRecord[] {
  return SEASONALITY.map((factor, idx) => {
    const monthNum = idx + 1;
    const month = `2026-${String(monthNum).padStart(2, '0')}`;
    const wave = 1 + ((idx % 3) - 1) * 0.014;
    const gmv = Math.round(seed.baseGmv * factor * wave);
    const gmvBudget = Math.round(gmv / seed.gmvBudgetRatio);
    const gmvLastYear = Math.round(gmv / (1 + seed.gmvYoyGrowth));

    const revenue = Math.round(seed.baseRevenue * (0.72 + 0.28 * factor) * wave);
    const rentFixed = Math.round(revenue * seed.fixedRentShare);
    const rentCommission = Math.round(revenue * seed.commissionShare * (0.88 + 0.15 * factor));
    const propertyFee = Math.round(revenue * seed.mgmtFeeShare);
    const diversifiedIncome = Math.max(80, revenue - rentFixed - rentCommission - propertyFee);

    const summerEnergyBoost = monthNum >= 7 && monthNum <= 9 ? 1.06 : 1.0;
    const opCost = Math.round(seed.baseOpCost * summerEnergyBoost * (0.97 + 0.03 * factor));
    const costBudget = Math.round(opCost / seed.costBudgetRatio);
    const noi = revenue - opCost;
    const noiBudget = Math.round(noi / seed.noiBudgetRatio);
    const noiLastYear = Math.round(noi / (1 + seed.noiYoyGrowth));

    const footfall = Number((seed.baseFootfall * factor * (0.98 + 0.02 * wave)).toFixed(1));
    const footfallLastYear = Number((footfall / (1 + seed.footfallYoyGrowth)).toFixed(1));
    const carFlow = Number((footfall * 0.24).toFixed(1));
    const transactions = Number(((footfall * seed.bagRate) / 100).toFixed(1));

    const occJitter = Number((seed.baseOccupancy + (idx - 5) * 0.08).toFixed(1));
    const colJitter = Number(Math.min(99.8, seed.baseCollectionRate + ((idx % 4) - 1.5) * 0.18).toFixed(1));
    const receivable = Math.round(revenue * 0.96);
    const collected = Math.round((receivable * colJitter) / 100);

    return {
      month,
      monthLabel: MONTH_LABELS[idx],
      gmv,
      gmvBudget,
      gmvLastYear,
      revenue,
      rentFixed,
      rentCommission,
      propertyFee,
      diversifiedIncome,
      opCost,
      costBudget,
      noi,
      noiBudget,
      noiLastYear,
      footfall,
      footfallLastYear,
      carFlow,
      transactions,
      memberSalesRatio: Number((seed.memberSalesRatio + (idx - 5) * 0.25).toFixed(1)),
      memberRepurchaseRate: Number((seed.memberRepurchaseRate + (idx - 5) * 0.18).toFixed(1)),
      activeMembers: Number((footfall * 0.26).toFixed(1)),
      occupancyRate: Math.min(99.2, occJitter),
      collectionRate: colJitter,
      receivable,
      collected,
    };
  });
}

export const MALL_PROFILES: MallProfile[] = MALL_SEEDS.map((seed) => ({
  id: seed.id,
  name: seed.name,
  shortName: seed.shortName,
  region: seed.region,
  city: seed.city,
  stage: seed.stage,
  openYears: seed.openYears,
  gfa: seed.gfa,
  gla: seed.gla,
  investCost: seed.investCost,
  parkingSpaces: seed.parkingSpaces,
  manager: seed.manager,
  monthly: buildMonthlyRecords(seed),
}));

interface TenantSeed {
  id: string;
  mallId: Exclude<MallId, 'ALL'>;
  brand: string;
  unitNo: string;
  floor: 'B1' | 'L1' | 'L2' | 'L3' | 'L4' | 'L5';
  category: Exclude<CategoryName, 'ALL'>;
  subCategory: string;
  area: number;
  monthlySales: number;
  monthlyRent: number;
  monthlyMgmtFee: number;
  rentType: '固定租金' | '两者取高' | '纯提成';
  commissionRate: number;
  daysToExpire: number;
  renewalStatus: '已锁定续签' | '谈判中' | '待定/调改' | '正常履约';
  reversionRate: number;
  arAmount: number;
  arDays: number;
  deposit: number;
  posAnomalyDays: number;
}

const TENANT_SEEDS: TenantSeed[] = [
  // 上海星悦万象广场 SH-01 (12家核心代表商户)
  { id: 'T-101', mallId: 'SH-01', brand: 'Lululemon 露露乐蒙', unitNo: 'L1-102', floor: 'L1', category: '精品零售', subCategory: '运动轻奢', area: 340, monthlySales: 215, monthlyRent: 24.5, monthlyMgmtFee: 2.8, rentType: '两者取高', commissionRate: 12, daysToExpire: 420, renewalStatus: '正常履约', reversionRate: 8.5, arAmount: 0, arDays: 0, deposit: 82, posAnomalyDays: 0 },
  { id: 'T-102', mallId: 'SH-01', brand: '丝芙兰 Sephora', unitNo: 'L1-108', floor: 'L1', category: '精品零售', subCategory: '国际美妆', area: 420, monthlySales: 268, monthlyRent: 29.0, monthlyMgmtFee: 3.4, rentType: '两者取高', commissionRate: 11, daysToExpire: 145, renewalStatus: '已锁定续签', reversionRate: 9.2, arAmount: 0, arDays: 0, deposit: 96, posAnomalyDays: 0 },
  { id: 'T-103', mallId: 'SH-01', brand: '周大福荟馆', unitNo: 'L1-116', floor: 'L1', category: '精品零售', subCategory: '黄金珠宝', area: 210, monthlySales: 312, monthlyRent: 22.8, monthlyMgmtFee: 1.7, rentType: '两者取高', commissionRate: 7, daysToExpire: 76, renewalStatus: '已锁定续签', reversionRate: 11.4, arAmount: 0, arDays: 0, deposit: 74, posAnomalyDays: 0 },
  { id: 'T-104', mallId: 'SH-01', brand: '始祖鸟 Arc’teryx', unitNo: 'L1-121', floor: 'L1', category: '精品零售', subCategory: '高端户外', area: 280, monthlySales: 242, monthlyRent: 23.6, monthlyMgmtFee: 2.3, rentType: '两者取高', commissionRate: 10, daysToExpire: 520, renewalStatus: '正常履约', reversionRate: 12.0, arAmount: 0, arDays: 0, deposit: 78, posAnomalyDays: 0 },
  { id: 'T-105', mallId: 'SH-01', brand: '泡泡玛特 POP MART', unitNo: 'B1-018', floor: 'B1', category: '精品零售', subCategory: '潮玩文创', area: 145, monthlySales: 108, monthlyRent: 11.2, monthlyMgmtFee: 1.2, rentType: '两者取高', commissionRate: 12, daysToExpire: 22, renewalStatus: '已锁定续签', reversionRate: 14.5, arAmount: 0, arDays: 0, deposit: 36, posAnomalyDays: 0 },
  { id: 'T-106', mallId: 'SH-01', brand: 'Theory 希奥瑞', unitNo: 'L2-206', floor: 'L2', category: '精品零售', subCategory: '轻奢女装', area: 240, monthlySales: 76, monthlyRent: 14.8, monthlyMgmtFee: 1.9, rentType: '固定租金', commissionRate: 0, daysToExpire: 64, renewalStatus: '谈判中', reversionRate: -2.0, arAmount: 16.7, arDays: 38, deposit: 48, posAnomalyDays: 0 },
  { id: 'T-107', mallId: 'SH-01', brand: '新荣记·荣小馆', unitNo: 'L4-401', floor: 'L4', category: '餐饮美食', subCategory: '精品正餐', area: 680, monthlySales: 248, monthlyRent: 26.2, monthlyMgmtFee: 4.8, rentType: '两者取高', commissionRate: 10, daysToExpire: 610, renewalStatus: '正常履约', reversionRate: 6.0, arAmount: 0, arDays: 0, deposit: 92, posAnomalyDays: 0 },
  { id: 'T-108', mallId: 'SH-01', brand: '喜茶 HEYTEA 黑金店', unitNo: 'L1-125', floor: 'L1', category: '餐饮美食', subCategory: '现制茶饮', area: 115, monthlySales: 74, monthlyRent: 8.6, monthlyMgmtFee: 0.9, rentType: '两者取高', commissionRate: 12, daysToExpire: 112, renewalStatus: '已锁定续签', reversionRate: 7.5, arAmount: 0, arDays: 0, deposit: 28, posAnomalyDays: 0 },
  { id: 'T-109', mallId: 'SH-01', brand: '炙匠烧肉酒场', unitNo: 'L5-508', floor: 'L5', category: '餐饮美食', subCategory: '日式烧肉', area: 360, monthlySales: 62, monthlyRent: 12.4, monthlyMgmtFee: 2.5, rentType: '固定租金', commissionRate: 0, daysToExpire: 48, renewalStatus: '待定/调改', reversionRate: -4.5, arAmount: 29.8, arDays: 72, deposit: 32, posAnomalyDays: 4 },
  { id: 'T-110', mallId: 'SH-01', brand: '海马体大师店', unitNo: 'L3-312', floor: 'L3', category: '生活配套', subCategory: '摄影美学', area: 260, monthlySales: 58, monthlyRent: 7.8, monthlyMgmtFee: 1.8, rentType: '固定租金', commissionRate: 0, daysToExpire: 290, renewalStatus: '正常履约', reversionRate: 4.0, arAmount: 0, arDays: 0, deposit: 28, posAnomalyDays: 0 },
  { id: 'T-111', mallId: 'SH-01', brand: 'Meland Club 亲子', unitNo: 'L3-301', floor: 'L3', category: '娱乐体验', subCategory: '亲子乐园', area: 1850, monthlySales: 218, monthlyRent: 24.0, monthlyMgmtFee: 9.2, rentType: '两者取高', commissionRate: 13, daysToExpire: 780, renewalStatus: '正常履约', reversionRate: 5.0, arAmount: 0, arDays: 0, deposit: 98, posAnomalyDays: 0 },
  { id: 'T-112', mallId: 'SH-01', brand: 'Ole’ 精品超市', unitNo: 'B1-001', floor: 'B1', category: '主力店', subCategory: '精品超市', area: 3400, monthlySales: 620, monthlyRent: 38.0, monthlyMgmtFee: 14.5, rentType: '纯提成', commissionRate: 6, daysToExpire: 950, renewalStatus: '正常履约', reversionRate: 3.5, arAmount: 0, arDays: 0, deposit: 140, posAnomalyDays: 0 },

  // 深圳湾海汇城 SZ-01 (10家核心代表商户)
  { id: 'T-201', mallId: 'SZ-01', brand: 'Apple 授权体验旗舰店', unitNo: 'L1-101', floor: 'L1', category: '精品零售', subCategory: '数码旗舰', area: 480, monthlySales: 540, monthlyRent: 34.5, monthlyMgmtFee: 3.8, rentType: '两者取高', commissionRate: 6, daysToExpire: 540, renewalStatus: '正常履约', reversionRate: 7.0, arAmount: 0, arDays: 0, deposit: 115, posAnomalyDays: 0 },
  { id: 'T-202', mallId: 'SZ-01', brand: 'Nike Rise 概念店', unitNo: 'L1-112', floor: 'L1', category: '精品零售', subCategory: '运动潮牌', area: 560, monthlySales: 235, monthlyRent: 25.4, monthlyMgmtFee: 4.2, rentType: '两者取高', commissionRate: 11, daysToExpire: 170, renewalStatus: '已锁定续签', reversionRate: 6.4, arAmount: 0, arDays: 0, deposit: 88, posAnomalyDays: 0 },
  { id: 'T-203', mallId: 'SZ-01', brand: 'Blueglass 酸奶', unitNo: 'B1-012', floor: 'B1', category: '餐饮美食', subCategory: '健康茶饮', area: 85, monthlySales: 49, monthlyRent: 5.8, monthlyMgmtFee: 0.7, rentType: '两者取高', commissionRate: 12, daysToExpire: 85, renewalStatus: '已锁定续签', reversionRate: 10.2, arAmount: 0, arDays: 0, deposit: 20, posAnomalyDays: 0 },
  { id: 'T-204', mallId: 'SZ-01', brand: '太二酸菜鱼', unitNo: 'L4-406', floor: 'L4', category: '餐饮美食', subCategory: '时尚川菜', area: 380, monthlySales: 158, monthlyRent: 16.5, monthlyMgmtFee: 2.6, rentType: '两者取高', commissionRate: 10, daysToExpire: 260, renewalStatus: '正常履约', reversionRate: 5.8, arAmount: 0, arDays: 0, deposit: 58, posAnomalyDays: 0 },
  { id: 'T-205', mallId: 'SZ-01', brand: '凑凑火锅·茶憩', unitNo: 'L5-502', floor: 'L5', category: '餐饮美食', subCategory: '台式火锅', area: 540, monthlySales: 146, monthlyRent: 21.8, monthlyMgmtFee: 3.6, rentType: '固定租金', commissionRate: 0, daysToExpire: 72, renewalStatus: '谈判中', reversionRate: 1.5, arAmount: 19.2, arDays: 24, deposit: 68, posAnomalyDays: 0 },
  { id: 'T-206', mallId: 'SZ-01', brand: 'UR 快时尚旗舰', unitNo: 'L2-201', floor: 'L2', category: '精品零售', subCategory: '时尚服饰', area: 1120, monthlySales: 208, monthlyRent: 23.0, monthlyMgmtFee: 6.8, rentType: '两者取高', commissionRate: 10, daysToExpire: 390, renewalStatus: '正常履约', reversionRate: 4.5, arAmount: 0, arDays: 0, deposit: 85, posAnomalyDays: 0 },
  { id: 'T-207', mallId: 'SZ-01', brand: '西西弗书店 & 矢量咖啡', unitNo: 'L3-308', floor: 'L3', category: '生活配套', subCategory: '文化阅读', area: 620, monthlySales: 68, monthlyRent: 8.2, monthlyMgmtFee: 3.1, rentType: '固定租金', commissionRate: 0, daysToExpire: 440, renewalStatus: '正常履约', reversionRate: 2.0, arAmount: 0, arDays: 0, deposit: 34, posAnomalyDays: 0 },
  { id: 'T-208', mallId: 'SZ-01', brand: '大疆创新体验中心', unitNo: 'L1-119', floor: 'L1', category: '精品零售', subCategory: '智能科技', area: 190, monthlySales: 126, monthlyRent: 13.8, monthlyMgmtFee: 1.5, rentType: '固定租金', commissionRate: 0, daysToExpire: 25, renewalStatus: '谈判中', reversionRate: 6.2, arAmount: 0, arDays: 0, deposit: 46, posAnomalyDays: 0 },
  { id: 'T-209', mallId: 'SZ-01', brand: '星际传奇潮玩电玩', unitNo: 'L4-415', floor: 'L4', category: '娱乐体验', subCategory: '潮玩电玩', area: 920, monthlySales: 112, monthlyRent: 14.5, monthlyMgmtFee: 5.2, rentType: '两者取高', commissionRate: 14, daysToExpire: 195, renewalStatus: '正常履约', reversionRate: 5.0, arAmount: 0, arDays: 0, deposit: 58, posAnomalyDays: 0 },
  { id: 'T-210', mallId: 'SZ-01', brand: '极悦普拉提美学馆', unitNo: 'L3-319', floor: 'L3', category: '生活配套', subCategory: '健康运动', area: 310, monthlySales: 38, monthlyRent: 7.4, monthlyMgmtFee: 1.9, rentType: '固定租金', commissionRate: 0, daysToExpire: 58, renewalStatus: '待定/调改', reversionRate: -6.0, arAmount: 24.5, arDays: 98, deposit: 22, posAnomalyDays: 3 },

  // 北京云尚国际中心 BJ-01 (10家代表商户 — 重点反映商务调改与风险)
  { id: 'T-301', mallId: 'BJ-01', brand: 'MAX MARA', unitNo: 'L1-103', floor: 'L1', category: '精品零售', subCategory: '国际轻奢', area: 310, monthlySales: 142, monthlyRent: 23.8, monthlyMgmtFee: 2.5, rentType: '固定租金', commissionRate: 0, daysToExpire: 120, renewalStatus: '谈判中', reversionRate: -3.5, arAmount: 26.3, arDays: 32, deposit: 78, posAnomalyDays: 0 },
  { id: 'T-302', mallId: 'BJ-01', brand: '鄂尔多斯 1980', unitNo: 'L2-208', floor: 'L2', category: '精品零售', subCategory: '商务男女装', area: 260, monthlySales: 48, monthlyRent: 11.4, monthlyMgmtFee: 2.0, rentType: '固定租金', commissionRate: 0, daysToExpire: 26, renewalStatus: '待定/调改', reversionRate: -8.0, arAmount: 38.4, arDays: 118, deposit: 30, posAnomalyDays: 5 },
  { id: 'T-303', mallId: 'BJ-01', brand: '雅诗兰黛精品店', unitNo: 'L1-106', floor: 'L1', category: '精品零售', subCategory: '国际美妆', area: 140, monthlySales: 138, monthlyRent: 14.2, monthlyMgmtFee: 1.2, rentType: '两者取高', commissionRate: 11, daysToExpire: 340, renewalStatus: '正常履约', reversionRate: 5.5, arAmount: 0, arDays: 0, deposit: 46, posAnomalyDays: 0 },
  { id: 'T-304', mallId: 'BJ-01', brand: '四季民福烤鸭', unitNo: 'L4-402', floor: 'L4', category: '餐饮美食', subCategory: '京味正餐', area: 720, monthlySales: 238, monthlyRent: 24.5, monthlyMgmtFee: 4.9, rentType: '两者取高', commissionRate: 10, daysToExpire: 480, renewalStatus: '正常履约', reversionRate: 7.2, arAmount: 0, arDays: 0, deposit: 86, posAnomalyDays: 0 },
  { id: 'T-305', mallId: 'BJ-01', brand: '比格意式餐厅', unitNo: 'L5-511', floor: 'L5', category: '餐饮美食', subCategory: '西式休闲', area: 420, monthlySales: 52, monthlyRent: 11.2, monthlyMgmtFee: 2.8, rentType: '固定租金', commissionRate: 0, daysToExpire: 44, renewalStatus: '待定/调改', reversionRate: -5.0, arAmount: 42.6, arDays: 104, deposit: 28, posAnomalyDays: 4 },
  { id: 'T-306', mallId: 'BJ-01', brand: 'G-Super 绿地超市', unitNo: 'B1-002', floor: 'B1', category: '主力店', subCategory: '精品超市', area: 2800, monthlySales: 365, monthlyRent: 24.0, monthlyMgmtFee: 11.2, rentType: '固定租金', commissionRate: 0, daysToExpire: 165, renewalStatus: '谈判中', reversionRate: 0.0, arAmount: 35.2, arDays: 46, deposit: 95, posAnomalyDays: 0 },
  { id: 'T-307', mallId: 'BJ-01', brand: '英皇电影城', unitNo: 'L5-501', floor: 'L5', category: '娱乐体验', subCategory: '高端影院', area: 4200, monthlySales: 186, monthlyRent: 29.0, monthlyMgmtFee: 14.5, rentType: '两者取高', commissionRate: 12, daysToExpire: 820, renewalStatus: '正常履约', reversionRate: 2.0, arAmount: 43.5, arDays: 68, deposit: 110, posAnomalyDays: 0 },
  { id: 'T-308', mallId: 'BJ-01', brand: 'Manner Coffee', unitNo: 'L1-128', floor: 'L1', category: '餐饮美食', subCategory: '精品咖啡', area: 65, monthlySales: 46, monthlyRent: 5.2, monthlyMgmtFee: 0.5, rentType: '固定租金', commissionRate: 0, daysToExpire: 215, renewalStatus: '正常履约', reversionRate: 8.0, arAmount: 0, arDays: 0, deposit: 18, posAnomalyDays: 0 },
  { id: 'T-309', mallId: 'BJ-01', brand: '丝域养发定制中心', unitNo: 'L3-315', floor: 'L3', category: '生活配套', subCategory: '丽人护理', area: 180, monthlySales: 26, monthlyRent: 5.6, monthlyMgmtFee: 1.3, rentType: '固定租金', commissionRate: 0, daysToExpire: 78, renewalStatus: '待定/调改', reversionRate: -4.0, arAmount: 21.8, arDays: 95, deposit: 18, posAnomalyDays: 0 },
  { id: 'T-310', mallId: 'BJ-01', brand: 'Descente 迪桑特', unitNo: 'L2-204', floor: 'L2', category: '精品零售', subCategory: '高端运动', area: 290, monthlySales: 134, monthlyRent: 15.6, monthlyMgmtFee: 2.1, rentType: '两者取高', commissionRate: 11, daysToExpire: 310, renewalStatus: '正常履约', reversionRate: 7.5, arAmount: 0, arDays: 0, deposit: 52, posAnomalyDays: 0 },

  // 成都天府悦荟 CD-01 (10家代表商户 — 反映培育期高客流待转化特征)
  { id: 'T-401', mallId: 'CD-01', brand: '盒马鲜生', unitNo: 'B1-001', floor: 'B1', category: '主力店', subCategory: '生鲜超市', area: 3600, monthlySales: 580, monthlyRent: 28.5, monthlyMgmtFee: 12.0, rentType: '纯提成', commissionRate: 5, daysToExpire: 1120, renewalStatus: '正常履约', reversionRate: 3.0, arAmount: 0, arDays: 0, deposit: 110, posAnomalyDays: 0 },
  { id: 'T-402', mallId: 'CD-01', brand: '海底捞智慧餐厅', unitNo: 'L4-401', floor: 'L4', category: '餐饮美食', subCategory: '川渝火锅', area: 920, monthlySales: 264, monthlyRent: 24.0, monthlyMgmtFee: 5.2, rentType: '两者取高', commissionRate: 9, daysToExpire: 650, renewalStatus: '正常履约', reversionRate: 5.0, arAmount: 0, arDays: 0, deposit: 85, posAnomalyDays: 0 },
  { id: 'T-403', mallId: 'CD-01', brand: '霸王茶姬西南旗舰店', unitNo: 'L1-110', floor: 'L1', category: '餐饮美食', subCategory: '东方茶饮', area: 120, monthlySales: 82, monthlyRent: 8.5, monthlyMgmtFee: 0.9, rentType: '两者取高', commissionRate: 11, daysToExpire: 320, renewalStatus: '正常履约', reversionRate: 9.0, arAmount: 0, arDays: 0, deposit: 28, posAnomalyDays: 0 },
  { id: 'T-404', mallId: 'CD-01', brand: '优衣库 UNIQLO', unitNo: 'L1-101', floor: 'L1', category: '精品零售', subCategory: '快时尚主力', area: 1650, monthlySales: 275, monthlyRent: 22.0, monthlyMgmtFee: 7.5, rentType: '纯提成', commissionRate: 8, daysToExpire: 890, renewalStatus: '正常履约', reversionRate: 4.0, arAmount: 0, arDays: 0, deposit: 80, posAnomalyDays: 0 },
  { id: 'T-405', mallId: 'CD-01', brand: '奈尔宝家庭中心', unitNo: 'L3-301', floor: 'L3', category: '娱乐体验', subCategory: '亲子玩乐', area: 2400, monthlySales: 198, monthlyRent: 21.0, monthlyMgmtFee: 9.6, rentType: '固定租金', commissionRate: 0, daysToExpire: 960, renewalStatus: '正常履约', reversionRate: 4.5, arAmount: 0, arDays: 0, deposit: 92, posAnomalyDays: 0 },
  { id: 'T-406', mallId: 'CD-01', brand: 'KKV 生活集合馆', unitNo: 'B1-016', floor: 'B1', category: '精品零售', subCategory: '潮品百货', area: 540, monthlySales: 96, monthlyRent: 10.2, monthlyMgmtFee: 3.1, rentType: '两者取高', commissionRate: 10, daysToExpire: 155, renewalStatus: '正常履约', reversionRate: 4.0, arAmount: 0, arDays: 0, deposit: 38, posAnomalyDays: 0 },
  { id: 'T-407', mallId: 'CD-01', brand: '小菜园新徽菜', unitNo: 'L4-409', floor: 'L4', category: '餐饮美食', subCategory: '大众正餐', area: 410, monthlySales: 116, monthlyRent: 11.4, monthlyMgmtFee: 2.5, rentType: '两者取高', commissionRate: 9, daysToExpire: 280, renewalStatus: '正常履约', reversionRate: 6.0, arAmount: 0, arDays: 0, deposit: 40, posAnomalyDays: 0 },
  { id: 'T-408', mallId: 'CD-01', brand: '蔚来 NIO House', unitNo: 'L1-118', floor: 'L1', category: '生活配套', subCategory: '新能源展厅', area: 480, monthlySales: 62, monthlyRent: 13.5, monthlyMgmtFee: 2.8, rentType: '固定租金', commissionRate: 0, daysToExpire: 420, renewalStatus: '正常履约', reversionRate: 3.0, arAmount: 0, arDays: 0, deposit: 48, posAnomalyDays: 0 },
  { id: 'T-409', mallId: 'CD-01', brand: '森马童装生活馆', unitNo: 'L3-314', floor: 'L3', category: '精品零售', subCategory: '儿童零售', area: 220, monthlySales: 29, monthlyRent: 5.2, monthlyMgmtFee: 1.4, rentType: '固定租金', commissionRate: 0, daysToExpire: 62, renewalStatus: '谈判中', reversionRate: -2.5, arAmount: 13.2, arDays: 42, deposit: 16, posAnomalyDays: 0 },
  { id: 'T-410', mallId: 'CD-01', brand: '木屋烧烤微醺店', unitNo: 'L5-505', floor: 'L5', category: '餐饮美食', subCategory: '夜宵烧烤', area: 340, monthlySales: 41, monthlyRent: 7.4, monthlyMgmtFee: 2.1, rentType: '固定租金', commissionRate: 0, daysToExpire: 28, renewalStatus: '待定/调改', reversionRate: -5.0, arAmount: 22.8, arDays: 94, deposit: 19, posAnomalyDays: 3 },
];

// 先计算各业态参考平均坪效（元/㎡/月）用于严格四象限划定
export const CATEGORY_BENCHMARK_SALES_PER_SQM: Record<Exclude<CategoryName, 'ALL'>, number> = {
  精品零售: 3800,
  餐饮美食: 3200,
  娱乐体验: 1150,
  生活配套: 1450,
  主力店: 1550,
};

export const OCR_WARNING_LINE = 18.0; // 18% 综合租售比红线

function getExpiryBucket(days: number): ExpiryBucket {
  if (days <= 30) return '≤30天';
  if (days <= 90) return '31-90天';
  if (days <= 180) return '91-180天';
  if (days <= 365) return '181-365天';
  return '>365天';
}

function getAgingBucket(days: number, arAmount: number): AgingBucket {
  if (arAmount <= 0 || days <= 0) return '无欠费';
  if (days <= 30) return '0-30天';
  if (days <= 60) return '31-60天';
  if (days <= 90) return '61-90天';
  return '90天+';
}

function computeLeaseEndDate(days: number): string {
  const base = new Date('2026-11-30T00:00:00');
  base.setDate(base.getDate() + days);
  return base.toISOString().slice(0, 10);
}

const MALL_NAME_MAP: Record<Exclude<MallId, 'ALL'>, string> = {
  'SH-01': '上海星悦万象广场',
  'SZ-01': '深圳湾海汇城',
  'BJ-01': '北京云尚国际中心',
  'CD-01': '成都天府悦荟',
};

export const TENANTS: TenantRecord[] = TENANT_SEEDS.map((t, index) => {
  const salesPerSqm = Math.round((t.monthlySales * 10000) / t.area);
  const rentPerSqm = Math.round((t.monthlyRent * 10000) / t.area);
  const ocr = Number((((t.monthlyRent + t.monthlyMgmtFee) / t.monthlySales) * 100).toFixed(1));
  const bench = CATEGORY_BENCHMARK_SALES_PER_SQM[t.category];

  let healthQuadrant: HealthQuadrant;
  if (salesPerSqm >= bench && ocr <= OCR_WARNING_LINE) {
    healthQuadrant = '明星商户';
  } else if (salesPerSqm < bench && ocr <= OCR_WARNING_LINE) {
    healthQuadrant = '潜力培育';
  } else if (salesPerSqm >= bench && ocr > OCR_WARNING_LINE) {
    healthQuadrant = '关注承压';
  } else {
    healthQuadrant = '高危预警';
  }

  const depositCoverage = t.arAmount > 0 ? Number((t.deposit / t.arAmount).toFixed(2)) : 99.0;
  const factors = [0.92, 0.96, 0.94, 1.05, 0.99, 1.0];
  const monthlyTrend = factors.map((f, i) =>
    Number((t.monthlySales * f * (1 + ((index + i) % 3 - 1) * 0.02)).toFixed(1))
  );

  return {
    ...t,
    mallName: MALL_NAME_MAP[t.mallId],
    salesPerSqm,
    rentPerSqm,
    ocr,
    healthQuadrant,
    expiryBucket: getExpiryBucket(t.daysToExpire),
    leaseEndDate: computeLeaseEndDate(t.daysToExpire),
    agingBucket: getAgingBucket(t.arDays, t.arAmount),
    depositCoverage,
    monthlyTrend,
  };
});

export const MARKETING_CAMPAIGNS: MarketingCampaign[] = [
  { id: 'MKT-01', mallId: 'SH-01', mallName: '上海星悦万象广场', name: '六周年“星光生活节”全馆满千返百', period: '2026-11', channel: '小程序+会员私域', budgetCost: 145, drivenSales: 2480, drivenFootfall: 28.4, newMembers: 9420, couponRedemptionRate: 46.2, roi: 17.1 },
  { id: 'MKT-02', mallId: 'SH-01', mallName: '上海星悦万象广场', name: '国庆国际美妆双倍积分周', period: '2026-10', channel: '企微导购+VIP邀约', budgetCost: 92, drivenSales: 1620, drivenFootfall: 16.5, newMembers: 5180, couponRedemptionRate: 52.8, roi: 17.6 },
  { id: 'MKT-03', mallId: 'SZ-01', mallName: '深圳湾海汇城', name: '海风微醺精酿夜巷市集', period: '2026-11', channel: '小红书种草+抖音团购', budgetCost: 88, drivenSales: 1290, drivenFootfall: 24.8, newMembers: 8340, couponRedemptionRate: 41.5, roi: 14.7 },
  { id: 'MKT-04', mallId: 'SZ-01', mallName: '深圳湾海汇城', name: '科技潮玩IP联名华南首展', period: '2026-10', channel: '户外大屏+社群裂变', budgetCost: 118, drivenSales: 1640, drivenFootfall: 31.2, newMembers: 10200, couponRedemptionRate: 38.4, roi: 13.9 },
  { id: 'MKT-05', mallId: 'BJ-01', mallName: '北京云尚国际中心', name: '商务白领午市餐饮68代100团购', period: '2026-11', channel: '大众点评+企业联盟', budgetCost: 64, drivenSales: 580, drivenFootfall: 9.2, newMembers: 2650, couponRedemptionRate: 34.1, roi: 9.1 },
  { id: 'MKT-06', mallId: 'BJ-01', mallName: '北京云尚国际中心', name: '秋冬季男装服饰满减特惠月', period: '2026-10', channel: '传统DM+短信触达', budgetCost: 76, drivenSales: 465, drivenFootfall: 5.8, newMembers: 1240, couponRedemptionRate: 18.6, roi: 6.1 },
  { id: 'MKT-07', mallId: 'CD-01', mallName: '成都天府悦荟', name: '亲子万圣节萌娃奇趣巡游派对', period: '2026-11', channel: '抖音本地推+社区地推', budgetCost: 72, drivenSales: 760, drivenFootfall: 22.6, newMembers: 7850, couponRedemptionRate: 29.5, roi: 10.6 },
  { id: 'MKT-08', mallId: 'CD-01', mallName: '成都天府悦荟', name: '新会员首单免费停车3小时+20元券', period: '2026-10', channel: '停车场道闸扫码拉新', budgetCost: 54, drivenSales: 685, drivenFootfall: 18.4, newMembers: 11600, couponRedemptionRate: 44.0, roi: 12.7 },
];

export const VACANT_UNITS: VacantUnit[] = [
  { id: 'V-01', mallId: 'BJ-01', mallName: '北京云尚国际中心', unitNo: 'L2-215', floor: 'L2', area: 480, targetCategory: '精品零售', vacantDays: 96, expectedRentPerSqm: 410, stage: '带看洽谈', candidateBrand: 'SALOMON 萨洛蒙旗舰店', owner: '王凯' },
  { id: 'V-02', mallId: 'BJ-01', mallName: '北京云尚国际中心', unitNo: 'L3-304', floor: 'L3', area: 620, targetCategory: '生活配套', vacantDays: 112, expectedRentPerSqm: 260, stage: '品牌储备', candidateBrand: '待匹配高端健康体验馆', owner: '王凯' },
  { id: 'V-03', mallId: 'BJ-01', mallName: '北京云尚国际中心', unitNo: 'L1-114', floor: 'L1', area: 245, targetCategory: '精品零售', vacantDays: 42, expectedRentPerSqm: 620, stage: '定铺审批', candidateBrand: '观夏 To Summer', owner: '李晓琳' },
  { id: 'V-04', mallId: 'BJ-01', mallName: '北京云尚国际中心', unitNo: 'L5-516', floor: 'L5', area: 390, targetCategory: '餐饮美食', vacantDays: 68, expectedRentPerSqm: 280, stage: '合同签约', candidateBrand: '麻六记升级店', owner: '李晓琳' },
  { id: 'V-05', mallId: 'CD-01', mallName: '成都天府悦荟', unitNo: 'L2-218', floor: 'L2', area: 310, targetCategory: '精品零售', vacantDays: 54, expectedRentPerSqm: 240, stage: '带看洽谈', candidateBrand: '蕉下 Beneunder 全品类店', owner: '赵明' },
  { id: 'V-06', mallId: 'CD-01', mallName: '成都天府悦荟', unitNo: 'L4-414', floor: 'L4', area: 450, targetCategory: '餐饮美食', vacantDays: 36, expectedRentPerSqm: 225, stage: '定铺审批', candidateBrand: '吼堂老火锅概念店', owner: '赵明' },
  { id: 'V-07', mallId: 'SZ-01', mallName: '深圳湾海汇城', unitNo: 'L3-322', floor: 'L3', area: 185, targetCategory: '生活配套', vacantDays: 29, expectedRentPerSqm: 310, stage: '合同签约', candidateBrand: '乐刻私教馆', owner: '周晨' },
  { id: 'V-08', mallId: 'SH-01', mallName: '上海星悦万象广场', unitNo: 'L2-219', floor: 'L2', area: 160, targetCategory: '精品零售', vacantDays: 19, expectedRentPerSqm: 580, stage: '合同签约', candidateBrand: 'MAIA ACTIVE 旗舰店', owner: '孙悦' },
];

// 各业态在项目指标中的典型权重（用于在业态筛选下同步缩放宏观趋势图与 KPI，保证多维度下钻真实感）
const CATEGORY_WEIGHTS: Record<Exclude<CategoryName, 'ALL'>, { gmv: number; revenue: number; area: number }> = {
  精品零售: { gmv: 0.43, revenue: 0.46, area: 0.31 },
  餐饮美食: { gmv: 0.25, revenue: 0.27, area: 0.24 },
  娱乐体验: { gmv: 0.1, revenue: 0.1, area: 0.16 },
  生活配套: { gmv: 0.08, revenue: 0.08, area: 0.11 },
  主力店: { gmv: 0.14, revenue: 0.09, area: 0.18 },
};

export interface AggregatedData {
  activeMalls: MallProfile[];
  filteredTenants: TenantRecord[];
  filteredCampaigns: MarketingCampaign[];
  filteredVacantUnits: VacantUnit[];
  monthlySeries: MallMonthlyRecord[];
  totals: {
    gmv: number;
    gmvBudget: number;
    gmvLastYear: number;
    gmvYoy: number;
    gmvBudgetAchieve: number;
    revenue: number;
    rentFixed: number;
    rentCommission: number;
    propertyFee: number;
    diversifiedIncome: number;
    opCost: number;
    costBudget: number;
    noi: number;
    noiBudget: number;
    noiLastYear: number;
    noiYoy: number;
    noiBudgetAchieve: number;
    noiMargin: number;
    footfall: number;
    footfallLastYear: number;
    footfallYoy: number;
    carFlow: number;
    transactions: number;
    bagRate: number;
    avgTicket: number;
    memberSalesRatio: number;
    memberRepurchaseRate: number;
    activeMembers: number;
    gla: number;
    gfa: number;
    investCost: number;
    annualizedYield: number;
    occupancyRate: number;
    vacancyRate: number;
    collectionRate: number;
    receivable: number;
    collected: number;
    totalAr: number;
    arOver90: number;
    arOver90Ratio: number;
    avgDepositCoverage: number;
    avgSalesPerSqm: number;
    avgOcr: number;
    commissionShare: number;
    diversifiedShare: number;
    avgReversionRate: number;
    avgVacantDays: number;
    posAnomalyCount: number;
    highRiskTenantCount: number;
  };
  floorStats: Array<{
    floor: string;
    footfall: number;
    retentionRate: number;
    salesPerSqm: number;
    rentPerSqm: number;
    occupancyRate: number;
    tenantCount: number;
  }>;
  categoryStats: Array<{
    category: Exclude<CategoryName, 'ALL'>;
    gmvShare: number;
    areaShare: number;
    rentShare: number;
    scissorsGap: number;
    avgOcr: number;
    avgSalesPerSqm: number;
    revenue: number;
  }>;
  expiryLadder: Array<{
    bucket: ExpiryBucket;
    count: number;
    area: number;
    glaRatio: number;
    unsettledArea: number;
  }>;
  agingLadder: Array<{
    bucket: Exclude<AgingBucket, '无欠费'>;
    amount: number;
    count: number;
    ratio: number;
  }>;
}

function getSliceMonths(monthly: MallMonthlyRecord[], range: GlobalFilters['timeRange']): MallMonthlyRecord[] {
  if (range === 'MTD') return monthly.slice(-1); // 2026-11
  if (range === 'QTD') return monthly.slice(-2); // 2026-10 ~ 2026-11
  return monthly; // 2026-01 ~ 2026-11
}

export function getAggregatedDashboardData(filters: GlobalFilters): AggregatedData {
  const activeMalls =
    filters.mallId === 'ALL'
      ? MALL_PROFILES
      : MALL_PROFILES.filter((m) => m.id === filters.mallId);

  const catWeight =
    filters.category === 'ALL' ? null : CATEGORY_WEIGHTS[filters.category];

  // Aggregate monthly series across selected malls (always full 11 months for trend charts, while totals follow timeRange)
  const fullMonthCount = activeMalls[0]?.monthly.length ?? 11;
  const fullMonthlySeries: MallMonthlyRecord[] = [];

  for (let i = 0; i < fullMonthCount; i++) {
    const first = activeMalls[0].monthly[i];
    let gmv = 0;
    let gmvBudget = 0;
    let gmvLastYear = 0;
    let revenue = 0;
    let rentFixed = 0;
    let rentCommission = 0;
    let propertyFee = 0;
    let diversifiedIncome = 0;
    let opCost = 0;
    let costBudget = 0;
    let noi = 0;
    let noiBudget = 0;
    let noiLastYear = 0;
    let footfall = 0;
    let footfallLastYear = 0;
    let carFlow = 0;
    let transactions = 0;
    let activeMembers = 0;
    let receivable = 0;
    let collected = 0;
    let glaWeightOcc = 0;
    let glaSum = 0;
    let memberWeighted = 0;
    let repurchaseWeighted = 0;

    for (const mall of activeMalls) {
      const m = mall.monthly[i];
      const gScale = catWeight ? catWeight.gmv : 1;
      const rScale = catWeight ? catWeight.revenue : 1;

      gmv += m.gmv * gScale;
      gmvBudget += m.gmvBudget * gScale;
      gmvLastYear += m.gmvLastYear * gScale;
      revenue += m.revenue * rScale;
      rentFixed += m.rentFixed * rScale;
      rentCommission += m.rentCommission * rScale;
      propertyFee += m.propertyFee * rScale;
      diversifiedIncome += m.diversifiedIncome * rScale;
      opCost += m.opCost * rScale;
      costBudget += m.costBudget * rScale;
      noi += m.noi * rScale;
      noiBudget += m.noiBudget * rScale;
      noiLastYear += m.noiLastYear * rScale;
      footfall += m.footfall;
      footfallLastYear += m.footfallLastYear;
      carFlow += m.carFlow;
      transactions += m.transactions * gScale;
      activeMembers += m.activeMembers;
      receivable += m.receivable * rScale;
      collected += m.collected * rScale;

      glaWeightOcc += m.occupancyRate * mall.gla;
      glaSum += mall.gla;
      memberWeighted += m.memberSalesRatio * m.gmv;
      repurchaseWeighted += m.memberRepurchaseRate * m.activeMembers;
    }

    const totalGmvUnscaled = activeMalls.reduce((s, x) => s + x.monthly[i].gmv, 0);
    const totalActUnscaled = activeMalls.reduce((s, x) => s + x.monthly[i].activeMembers, 0);

    fullMonthlySeries.push({
      month: first.month,
      monthLabel: first.monthLabel,
      gmv: Math.round(gmv),
      gmvBudget: Math.round(gmvBudget),
      gmvLastYear: Math.round(gmvLastYear),
      revenue: Math.round(revenue),
      rentFixed: Math.round(rentFixed),
      rentCommission: Math.round(rentCommission),
      propertyFee: Math.round(propertyFee),
      diversifiedIncome: Math.round(diversifiedIncome),
      opCost: Math.round(opCost),
      costBudget: Math.round(costBudget),
      noi: Math.round(noi),
      noiBudget: Math.round(noiBudget),
      noiLastYear: Math.round(noiLastYear),
      footfall: Number(footfall.toFixed(1)),
      footfallLastYear: Number(footfallLastYear.toFixed(1)),
      carFlow: Number(carFlow.toFixed(1)),
      transactions: Number(transactions.toFixed(1)),
      memberSalesRatio: Number((memberWeighted / (totalGmvUnscaled || 1)).toFixed(1)),
      memberRepurchaseRate: Number((repurchaseWeighted / (totalActUnscaled || 1)).toFixed(1)),
      activeMembers: Number(activeMembers.toFixed(1)),
      occupancyRate: Number((glaWeightOcc / (glaSum || 1)).toFixed(1)),
      collectionRate: Number(((collected / (receivable || 1)) * 100).toFixed(1)),
      receivable: Math.round(receivable),
      collected: Math.round(collected),
    });
  }

  const slicedSeries = getSliceMonths(fullMonthlySeries, filters.timeRange);
  const monthCount = slicedSeries.length || 1;

  // Filtered tenant list (applies mallId, category, and optional cross-filter linkage)
  const baseTenants = TENANTS.filter((t) => {
    if (filters.mallId !== 'ALL' && t.mallId !== filters.mallId) return false;
    if (filters.category !== 'ALL' && t.category !== filters.category) return false;
    return true;
  });

  const filteredTenants = baseTenants.filter((t) => {
    if (filters.floor && t.floor !== filters.floor) return false;
    if (filters.healthQuadrant && t.healthQuadrant !== filters.healthQuadrant) return false;
    if (filters.expiryBucket && t.expiryBucket !== filters.expiryBucket) return false;
    if (filters.agingBucket && t.agingBucket !== filters.agingBucket) return false;
    return true;
  });

  const filteredCampaigns = MARKETING_CAMPAIGNS.filter((c) => {
    if (filters.mallId !== 'ALL' && c.mallId !== filters.mallId) return false;
    return true;
  });

  const filteredVacantUnits = VACANT_UNITS.filter((v) => {
    if (filters.mallId !== 'ALL' && v.mallId !== filters.mallId) return false;
    if (filters.category !== 'ALL' && v.targetCategory !== filters.category) return false;
    if (filters.floor && v.floor !== filters.floor) return false;
    return true;
  });

  const sumField = (key: keyof MallMonthlyRecord) =>
    slicedSeries.reduce((acc, cur) => acc + Number(cur[key]), 0);

  const gmv = Math.round(sumField('gmv'));
  const gmvBudget = Math.round(sumField('gmvBudget'));
  const gmvLastYear = Math.round(sumField('gmvLastYear'));
  const revenue = Math.round(sumField('revenue'));
  const rentFixed = Math.round(sumField('rentFixed'));
  const rentCommission = Math.round(sumField('rentCommission'));
  const propertyFee = Math.round(sumField('propertyFee'));
  const diversifiedIncome = Math.round(sumField('diversifiedIncome'));
  const opCost = Math.round(sumField('opCost'));
  const costBudget = Math.round(sumField('costBudget'));
  const noi = Math.round(sumField('noi'));
  const noiBudget = Math.round(sumField('noiBudget'));
  const noiLastYear = Math.round(sumField('noiLastYear'));
  const footfall = Number(sumField('footfall').toFixed(1));
  const footfallLastYear = Number(sumField('footfallLastYear').toFixed(1));
  const carFlow = Number(sumField('carFlow').toFixed(1));
  const transactions = Number(sumField('transactions').toFixed(1));
  const receivable = Math.round(sumField('receivable'));
  const collected = Math.round(sumField('collected'));

  const gla = Math.round(
    activeMalls.reduce((s, m) => s + m.gla, 0) * (catWeight ? catWeight.area : 1)
  );
  const gfa = activeMalls.reduce((s, m) => s + m.gfa, 0);
  const investCost = Number(activeMalls.reduce((s, m) => s + m.investCost, 0).toFixed(1));

  const latestSlice = slicedSeries[slicedSeries.length - 1];
  const occupancyRate = latestSlice.occupancyRate;
  const vacancyRate = Number((100 - occupancyRate).toFixed(1));
  const collectionRate = Number(((collected / (receivable || 1)) * 100).toFixed(1));

  // Tenant-derived AR & Health Metrics (based on baseTenants or filteredTenants)
  const arTenants = baseTenants.filter((t) => t.arAmount > 0);
  const totalAr = Number(arTenants.reduce((s, t) => s + t.arAmount, 0).toFixed(1));
  const arOver90 = Number(
    arTenants
      .filter((t) => t.agingBucket === '90天+')
      .reduce((s, t) => s + t.arAmount, 0)
      .toFixed(1)
  );
  const arOver90Ratio = totalAr > 0 ? Number(((arOver90 / totalAr) * 100).toFixed(1)) : 0;
  const totalArDeposit = arTenants.reduce((s, t) => s + t.deposit, 0);
  const avgDepositCoverage = totalAr > 0 ? Number((totalArDeposit / totalAr).toFixed(2)) : 99;

  const tenantSalesSum = baseTenants.reduce((s, t) => s + t.monthlySales, 0);
  const tenantAreaSum = baseTenants.reduce((s, t) => s + t.area, 0);
  const tenantRentMgmtSum = baseTenants.reduce((s, t) => s + t.monthlyRent + t.monthlyMgmtFee, 0);

  const avgSalesPerSqm =
    tenantAreaSum > 0
      ? Math.round((tenantSalesSum * 10000) / tenantAreaSum)
      : Math.round(((gmv / monthCount) * 10000) / (gla || 1));

  const avgOcr =
    tenantSalesSum > 0 ? Number(((tenantRentMgmtSum / tenantSalesSum) * 100).toFixed(1)) : 12.5;

  const avgReversionRate =
    baseTenants.length > 0
      ? Number(
          (baseTenants.reduce((s, t) => s + t.reversionRate, 0) / baseTenants.length).toFixed(1)
        )
      : 4.5;

  const avgVacantDays =
    filteredVacantUnits.length > 0
      ? Math.round(
          filteredVacantUnits.reduce((s, v) => s + v.vacantDays, 0) / filteredVacantUnits.length
        )
      : 32;

  const annualizedNoiYi = ((noi / monthCount) * 12) / 10000; // 亿元
  const annualizedYield = investCost > 0 ? Number(((annualizedNoiYi / investCost) * 100).toFixed(2)) : 0;

  // Floor stats (B1 - L5)
  const floorBaseMultipliers: Record<string, { ffRatio: number; occDelta: number; salesBoost: number }> = {
    B1: { ffRatio: 0.78, occDelta: 1.2, salesBoost: 0.92 },
    L1: { ffRatio: 1.0, occDelta: 1.8, salesBoost: 1.38 },
    L2: { ffRatio: 0.68, occDelta: -0.6, salesBoost: 0.95 },
    L3: { ffRatio: 0.54, occDelta: -1.4, salesBoost: 0.76 },
    L4: { ffRatio: 0.59, occDelta: 0.5, salesBoost: 0.88 },
    L5: { ffRatio: 0.43, occDelta: -1.8, salesBoost: 0.72 },
  };
  const l1Footfall = Number((footfall * 0.88).toFixed(1));

  const floorStats = FLOOR_LIST.map((fl) => {
    const flTenants = baseTenants.filter((t) => t.floor === fl);
    const flArea = flTenants.reduce((s, t) => s + t.area, 0);
    const flSales = flTenants.reduce((s, t) => s + t.monthlySales, 0);
    const flRent = flTenants.reduce((s, t) => s + t.monthlyRent, 0);
    const meta = floorBaseMultipliers[fl];
    const ff = Number((l1Footfall * meta.ffRatio).toFixed(1));
    return {
      floor: fl,
      footfall: ff,
      retentionRate: Math.round(meta.ffRatio * 100),
      salesPerSqm: flArea > 0 ? Math.round((flSales * 10000) / flArea) : Math.round(avgSalesPerSqm * meta.salesBoost),
      rentPerSqm: flArea > 0 ? Math.round((flRent * 10000) / flArea) : 260,
      occupancyRate: Number(Math.min(99.5, Math.max(84, occupancyRate + meta.occDelta)).toFixed(1)),
      tenantCount: flTenants.length,
    };
  });

  // Category scissors stats
  const totalTenantArea = TENANTS.filter((t) => filters.mallId === 'ALL' || t.mallId === filters.mallId).reduce(
    (s, t) => s + t.area,
    0
  );
  const totalTenantRent = TENANTS.filter((t) => filters.mallId === 'ALL' || t.mallId === filters.mallId).reduce(
    (s, t) => s + t.monthlyRent,
    0
  );
  const totalTenantSales = TENANTS.filter((t) => filters.mallId === 'ALL' || t.mallId === filters.mallId).reduce(
    (s, t) => s + t.monthlySales,
    0
  );

  const categoryStats = CATEGORY_LIST.map((cat) => {
    const catList = TENANTS.filter(
      (t) => (filters.mallId === 'ALL' || t.mallId === filters.mallId) && t.category === cat
    );
    const cArea = catList.reduce((s, t) => s + t.area, 0);
    const cRent = catList.reduce((s, t) => s + t.monthlyRent, 0);
    const cMgmt = catList.reduce((s, t) => s + t.monthlyMgmtFee, 0);
    const cSales = catList.reduce((s, t) => s + t.monthlySales, 0);

    const areaShare = Number(((cArea / (totalTenantArea || 1)) * 100).toFixed(1));
    const rentShare = Number(((cRent / (totalTenantRent || 1)) * 100).toFixed(1));
    const gmvShare = Number(((cSales / (totalTenantSales || 1)) * 100).toFixed(1));
    return {
      category: cat,
      gmvShare,
      areaShare,
      rentShare,
      scissorsGap: Number((rentShare - areaShare).toFixed(1)),
      avgOcr: cSales > 0 ? Number((((cRent + cMgmt) / cSales) * 100).toFixed(1)) : 0,
      avgSalesPerSqm: cArea > 0 ? Math.round((cSales * 10000) / cArea) : 0,
      revenue: Math.round(cRent * monthCount),
    };
  });

  // Expiry ladder
  const expiryBuckets: ExpiryBucket[] = ['≤30天', '31-90天', '91-180天', '181-365天', '>365天'];
  const expiryLadder = expiryBuckets.map((bucket) => {
    const list = baseTenants.filter((t) => t.expiryBucket === bucket);
    const area = list.reduce((s, t) => s + t.area, 0);
    const unsettledArea = list
      .filter((t) => t.renewalStatus === '待定/调改' || t.renewalStatus === '谈判中')
      .reduce((s, t) => s + t.area, 0);
    return {
      bucket,
      count: list.length,
      area,
      glaRatio: Number(((area / (gla || 1)) * 100).toFixed(1)),
      unsettledArea,
    };
  });

  // Aging ladder
  const agingBuckets: Array<Exclude<AgingBucket, '无欠费'>> = ['0-30天', '31-60天', '61-90天', '90天+'];
  const agingLadder = agingBuckets.map((bucket) => {
    const list = arTenants.filter((t) => t.agingBucket === bucket);
    const amount = Number(list.reduce((s, t) => s + t.arAmount, 0).toFixed(1));
    return {
      bucket,
      amount,
      count: list.length,
      ratio: totalAr > 0 ? Number(((amount / totalAr) * 100).toFixed(1)) : 0,
    };
  });

  return {
    activeMalls,
    filteredTenants,
    filteredCampaigns,
    filteredVacantUnits,
    monthlySeries: fullMonthlySeries,
    totals: {
      gmv,
      gmvBudget,
      gmvLastYear,
      gmvYoy: Number((((gmv - gmvLastYear) / (gmvLastYear || 1)) * 100).toFixed(1)),
      gmvBudgetAchieve: Number(((gmv / (gmvBudget || 1)) * 100).toFixed(1)),
      revenue,
      rentFixed,
      rentCommission,
      propertyFee,
      diversifiedIncome,
      opCost,
      costBudget,
      noi,
      noiBudget,
      noiLastYear,
      noiYoy: Number((((noi - noiLastYear) / (noiLastYear || 1)) * 100).toFixed(1)),
      noiBudgetAchieve: Number(((noi / (noiBudget || 1)) * 100).toFixed(1)),
      noiMargin: Number(((noi / (revenue || 1)) * 100).toFixed(1)),
      footfall,
      footfallLastYear,
      footfallYoy: Number((((footfall - footfallLastYear) / (footfallLastYear || 1)) * 100).toFixed(1)),
      carFlow,
      transactions,
      bagRate: Number(((transactions / (footfall || 1)) * 100).toFixed(1)),
      avgTicket: Math.round((gmv / (transactions || 1))),
      memberSalesRatio: latestSlice.memberSalesRatio,
      memberRepurchaseRate: latestSlice.memberRepurchaseRate,
      activeMembers: Number((sumField('activeMembers') / monthCount).toFixed(1)),
      gla,
      gfa,
      investCost,
      annualizedYield,
      occupancyRate,
      vacancyRate,
      collectionRate,
      receivable,
      collected,
      totalAr,
      arOver90,
      arOver90Ratio,
      avgDepositCoverage,
      avgSalesPerSqm,
      avgOcr,
      commissionShare: Number(((rentCommission / (rentFixed + rentCommission || 1)) * 100).toFixed(1)),
      diversifiedShare: Number(((diversifiedIncome / (revenue || 1)) * 100).toFixed(1)),
      avgReversionRate,
      avgVacantDays,
      posAnomalyCount: baseTenants.filter((t) => t.posAnomalyDays >= 3).length,
      highRiskTenantCount: baseTenants.filter((t) => t.healthQuadrant === '高危预警').length,
    },
    floorStats,
    categoryStats,
    expiryLadder,
    agingLadder,
  };
}

export function computeBusinessAlerts(filters: GlobalFilters): BusinessAlert[] {
  const alerts: BusinessAlert[] = [];
  const data = getAggregatedDashboardData(filters);

  // 1. 项目出租率预警 (< 93%)
  for (const mall of data.activeMalls) {
    const latest = mall.monthly[mall.monthly.length - 1];
    if (latest.occupancyRate < 93) {
      alerts.push({
        id: `ALT-OCC-${mall.id}`,
        severity: latest.occupancyRate < 92 ? 'red' : 'amber',
        domain: '招商',
        targetPage: 'leasing',
        mallId: mall.id,
        mallName: mall.shortName,
        title: `${mall.shortName}综合出租率低于警戒线`,
        detail: `当前 GLA 出租率仅 ${latest.occupancyRate}%，空置面积约 ${Math.round((mall.gla * (100 - latest.occupancyRate)) / 100).toLocaleString()}㎡，拖累固定租金底盘。`,
        metricValue: `${latest.occupancyRate}%`,
        actionSuggestion: '优先推进 L2/L3 主力空铺定铺审批，缩短空置去化周期。',
      });
    }
    if (latest.collectionRate < 96) {
      alerts.push({
        id: `ALT-COL-${mall.id}`,
        severity: 'red',
        domain: '财务',
        targetPage: 'finance',
        mallId: mall.id,
        mallName: mall.shortName,
        title: `${mall.shortName}当期收缴率未达 96% 红线`,
        detail: `本月收缴率 ${latest.collectionRate}%，应收 ${latest.receivable} 万 / 实收 ${latest.collected} 万，存在账龄恶化风险。`,
        metricValue: `${latest.collectionRate}%`,
        actionSuggestion: '财务联合商管对逾期超 60 天商户下发书面催款函。',
      });
    }
  }

  // 2. 高危商户（高租售比 & 低坪效 或 押金覆盖不足）
  const tenants = TENANTS.filter(
    (t) =>
      (filters.mallId === 'ALL' || t.mallId === filters.mallId) &&
      (filters.category === 'ALL' || t.category === filters.category)
  );

  for (const t of tenants) {
    if (t.arAmount > 0 && t.depositCoverage < 1.2) {
      alerts.push({
        id: `ALT-DEP-${t.id}`,
        severity: t.depositCoverage < 1.0 ? 'red' : 'amber',
        domain: '财务',
        targetPage: 'finance',
        mallId: t.mallId,
        mallName: MALL_NAME_MAP[t.mallId],
        title: `${t.brand}（${t.unitNo}）欠费穿仓风险`,
        detail: `累计欠费 ${t.arAmount} 万元（账龄 ${t.arDays} 天），实缴押金 ${t.deposit} 万元，押金覆盖率仅 ${t.depositCoverage} 倍。`,
        metricValue: `${t.depositCoverage}x 覆盖`,
        actionSuggestion: '立即停止续延优惠，冻结积分结算并启动保证金保全程序。',
        tenantId: t.id,
      });
    }
    if (t.healthQuadrant === '高危预警' && t.ocr > 20) {
      alerts.push({
        id: `ALT-OCR-${t.id}`,
        severity: 'red',
        domain: '商管',
        targetPage: 'commercial',
        mallId: t.mallId,
        mallName: MALL_NAME_MAP[t.mallId],
        title: `${t.brand}（${t.unitNo}）租售比超标（高危象限）`,
        detail: `综合租售比高达 ${t.ocr}%，月坪效仅 ${t.salesPerSqm} 元/㎡${t.posAnomalyDays >= 3 ? `，且已连续 ${t.posAnomalyDays} 天 POS 零上报` : ''}。`,
        metricValue: `租售比 ${t.ocr}%`,
        actionSuggestion: '商管驻店排查货品与POS核销，招商同步储备同业态替补品牌。',
        tenantId: t.id,
      });
    }
    if (t.daysToExpire <= 90 && t.renewalStatus !== '已锁定续签') {
      alerts.push({
        id: `ALT-EXP-${t.id}`,
        severity: t.daysToExpire <= 30 ? 'red' : 'amber',
        domain: '招商',
        targetPage: 'leasing',
        mallId: t.mallId,
        mallName: MALL_NAME_MAP[t.mallId],
        title: `${t.brand} 租约 ${t.daysToExpire} 天到期未锁定`,
        detail: `${t.unitNo}（${t.area}㎡）将于 ${t.leaseEndDate} 到期，当前状态「${t.renewalStatus}」，存在断租空置风险。`,
        metricValue: `剩 ${t.daysToExpire} 天`,
        actionSuggestion: t.daysToExpire <= 30 ? '本周内确定退铺交接或签约方案！' : '进入 T-90 倒计时锁定节点。',
        tenantId: t.id,
      });
    }
  }

  return alerts.sort((a, b) => (a.severity === b.severity ? 0 : a.severity === 'red' ? -1 : 1));
}
