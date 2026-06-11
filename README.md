# 光宇云享移动端原型

这是光宇云享移动端界面的 React/Vite 原型工程。当前代码来自 Kimi Agent 生成包，已正式展开到 repo 根目录，并做了基础工程化整理。

## 技术栈

- React 19
- TypeScript
- Vite
- Tailwind CSS
- shadcn/Radix 组件模板

## 本地开发

```bash
npm ci
npm run dev
```

默认开发地址是 `http://localhost:3000/`。

## 常用命令

```bash
npm run build
npm run lint
npm run preview
```

## 当前页面结构

- 工作台：对话、定时任务、积分
- 网络：节点设备、收入、余额、GNS、提现、扫码添加设备
- 我的：账户信息、实名认证、手机号、客服、技能库、记忆库、通知设置、协议与帮助

## 代码结构

```text
src/
  App.tsx                 应用根组件和主导航状态
  data/mockData.ts        原型 mock 数据
  sections/               主要业务页面
  sections/subpages/      页面内二级页面
  components/Icons.tsx    手写 SVG 图标集合
  components/ui/          shadcn/Radix 模板组件
  types/index.ts          共享类型
```

## 接管备注

当前仍是前端原型，没有真实后端、登录态、API 层或持久化。后续接入业务时，建议优先补齐 API service、真实路由或小程序页栈、状态管理、错误/加载态，以及关键流程的自动化测试。
