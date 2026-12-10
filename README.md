# 购物中心 BI 经营分析体系与 Quick BI Demo 原型

本项目针对购物中心**“集团多项目管控 + 单项目穿透（项目 → 楼层 → 业态 → 品牌铺位）”**管理场景，沉淀了一套完整的业务调研文档、核心指标体系、商业管理方法论与阿里云 Quick BI 落地架构，并配套构建了高度还原 Quick BI 浅色商务工作台体验的高交互本地 Demo 原型。

- **当前版本**：`v1.0.0`（查看 [CHANGELOG.md](CHANGELOG.md) | [GitHub Releases](https://github.com/tiansong12/shopping-mall-quickbi-demo/releases)）
- **GitHub 仓库**：https://github.com/tiansong12/shopping-mall-quickbi-demo
- **在线预览（GitHub Pages）**：https://tiansong12.github.io/shopping-mall-quickbi-demo/

---

## 一、项目结构

```text
shopping-mall-quickbi-demo/
├── .github/workflows/deploy-pages.yml            # GitHub Pages 自动构建与发布流水线
├── .releaserc.yml                                # 版本发布配置（版本文件/Changelog规则）
├── CHANGELOG.md                                  # 语义化版本变更日志
├── docs/                                         # 调研、方法论与环境部署文档包
│   ├── 01-购物中心核心指标体系与计算逻辑.md          # 5大角色45项核心指标公式、口径、阈值与数据源
│   ├── 02-分析维度与商业管理方法论.md               # 6大维度模型及NOI价值树/四象限/180-90-30管控法
│   ├── 03-Quick-BI最佳实践与落地架构.md            # DWS数仓建模、Quick BI功能映射、RLS与智能小Q实践
│   └── 04-环境配置与部署说明.md                    # 完整本地环境配置、镜像加速、Nginx/Pages部署与排错
├── demo/                                         # Quick BI 高保真交互原型 (React + Vite + ECharts)
│   ├── src/
│   │   ├── data/                                 # 高仿真4项目42商户经营数据与指标字典
│   │   ├── components/                           # Quick BI 卡片、指标口径抽屉、预警中心、智能小Q、商户360诊断
│   │   ├── pages/                                # 5大角色业务看板 + 指标字典与Quick BI实施蓝图页
│   │   └── App.tsx                               # Quick BI 数据门户框架与全局联动筛选引擎
│   └── package.json
└── README.md
```

---

## 二、覆盖业务角色与核心看板

1. **管理层驾驶舱（总裁 / 项目总）**：集团与单项目 GMV、总营收、NOI、NOI Margin、出租率与全口径坪效总览；多项目对比联动、NOI 预算达成趋势、业态营收构成与红黑榜评估。
2. **运营层看板（企划 / 市场 / 会员）**：进店客流、车流转化、提袋率、客单价、会员消费占比与复购率；全链路消费漏斗、会员等级活跃分析及重点营销活动 ROI 投入产出评估。
3. **商管看板（营运督导 / 楼层）**：核心「坪效 × 租售比」四象限商户健康度诊断（支持点击商户点弹出 360° 经营档案）、B1-L5 楼层客流与坪效对比、业态面积与租金剪刀差分析、帮扶预警台账。
4. **招商看板（招商租赁 / 资管）**：GLA 综合出租率/空置率、租约到期阶梯管控（30/90/180/365天+）、租金结构与续签租金增长率（Reversion Rate）、招商转化漏斗及到期/空置铺位台账。
5. **财务看板（商业财务 / 资管财务）**：NOI 价值树瀑布拆解、月度应收实收与收缴率趋势、欠费账龄结构（0-30/31-60/61-90/90+天）、预算执行偏差及高风险押金覆盖率预警。
6. **指标字典与 Quick BI 实施蓝图**：内置全站可检索指标字典、数仓→Quick BI 分层架构、行级权限（RLS）矩阵与监控告警落地清单。

---

## 三、环境配置与本地运行

### 环境要求
- **Node.js** `>= 18.0.0`（推荐 **20.x LTS**）
- **npm** `>= 9.0.0`
- **Git** `>= 2.30`

### 快速启动步骤
```bash
# 1. 克隆仓库并进入前端目录
git clone https://github.com/tiansong12/shopping-mall-quickbi-demo.git
cd shopping-mall-quickbi-demo/demo

# 2. 安装依赖（国内网络可加 --registry=https://registry.npmmirror.com）
npm install

# 3. 启动本地开发服务器
npm run dev
```
启动后在浏览器访问 `http://localhost:5173/` 即可体验。

### 生产构建与本地预览
```bash
cd demo
npm run build     # 执行 tsc --noEmit 类型检查与 Vite 生产打包（输出至 demo/dist）
npm run preview   # 本地预览生产构建产物
```

> 详细的环境安装（macOS / Windows / nvm）、国内镜像源配置、GitHub Pages 与 Nginx 部署及常见故障排查，请查阅 **[docs/04-环境配置与部署说明.md](docs/04-环境配置与部署说明.md)**。

---

## 四、版本管理与发版规范

本项目采用 **SemVer 语义化版本**（`主版本号.次版本号.修订号`，如 `v1.0.0`），并配置了 `.releaserc.yml` 与 `CHANGELOG.md` 规范管理：

| 版本位 | 触发场景示例 |
| :--- | :--- |
| **MAJOR（主版本 `X.0.0`）** | 指标口径体系重大调整、看板或数仓架构不兼容重构 |
| **MINOR（次版本 `1.X.0`）** | 新增看板专题、新增业务角色/维度、新增可视化图表或交互能力 |
| **PATCH（修订号 `1.0.X`）** | 指标口径微调、仿真数据补充、界面 Bug 修复、调研或配置文档补充 |

### 后续指定版本号更新流程
当你完成改动并确定新版本号（例如 `1.1.0`）时，只需按以下步骤发布（或直接告诉我版本号，由我代为完成）：
1. **更新版本号**：修改 `demo/package.json` 中的 `"version"` 字段为 `"1.1.0"`（页面右上/顶部徽标会自动读取同步）。
2. **记录变更日志**：在 `CHANGELOG.md` 顶部新增 `## 1.1.0 - YYYY-MM-DD` 章节记录改动内容。
3. **提交并打附注标签**：
   ```bash
   git add .
   git commit -m "chore: release v1.1.0"
   git tag -a v1.1.0 -m "Release v1.1.0"
   git push origin main --follow-tags
   ```
4. **发布 GitHub Release & 自动更新 Pages**：推送 `main` 后 GitHub Actions 会自动刷新 GitHub Pages 在线版本；通过 `gh release create v1.1.0` 即可同步发布正式 Release。
