# SealTRPG Portal

海豹跑团工具集的主门户网站，提供统一的工具导航和访问入口。

## 🎯 项目特点

- **暗黑奇幻风格**：深紫色与金色的配色方案
- **玻璃拟态设计**：现代化的毛玻璃效果
- **响应式布局**：完美适配各种设备
- **优雅动画**：柔和的悬停效果和过渡动画

## 🛠️ 技术栈

- **Next.js 14** - React框架
- **TypeScript** - 类型安全
- **TailwindCSS** - 样式框架
- **Lucide React** - 图标库
- **Cinzel字体** - 优雅的衬线字体

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 启动生产服务器
```bash
npm start
```

## 📁 项目结构

```
@Portal/
├── app/
│   ├── globals.css      # 全局样式
│   ├── layout.tsx       # 根布局
│   └── page.tsx         # 主页面
├── package.json         # 依赖配置
├── next.config.js       # Next.js配置
├── tailwind.config.js   # Tailwind配置
├── tsconfig.json        # TypeScript配置
└── README.md           # 项目说明
```

## 🎨 设计系统

### 颜色方案
- **主色调**：深紫色 (Deep Violet)
- **强调色**：金色 (Gold)
- **背景**：深色渐变
- **玻璃效果**：半透明白色

### 字体
- **主字体**：Cinzel (衬线字体)
- **字重**：400, 500, 600, 700

### 动画效果
- **悬停发光**：紫色光晕
- **浮动动画**：背景装饰元素
- **缩放效果**：卡片悬停缩放

## 🔧 工具卡片

### 当前可用
- **海豹骰子 (GoodDice)** - 实时多人掷骰工具

### 即将推出
- **角色卡册** - 数字化角色卡管理
- **故事生成器** - AI驱动的故事创作工具

## 📱 响应式设计

- **移动端**：单列布局
- **平板端**：双列布局
- **桌面端**：三列布局

## 🚀 部署

### Vercel部署
```bash
vercel --prod
```

### 静态导出
```bash
npm run build
```

## 📄 许可证

© 2024 SealTRPG. 保留所有权利。
