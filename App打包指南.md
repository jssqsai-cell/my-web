# 蔬菜小票打印系统 - App打包指南

## 📱 项目简介

本项目是一个生鲜蔬菜小票打印系统，支持销售管理、商品管理、数据统计等功能。项目基于Web技术开发，可以通过Capacitor打包成原生App。

## 🚀 快速开始

### 1. 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0
- Python 3.x (用于开发服务器)
- Android Studio (用于Android打包)
- Xcode (用于iOS打包，仅Mac)

### 2. 安装依赖

```bash
# 安装Node.js依赖
npm install

# 安装Capacitor CLI
npm install -g @capacitor/cli
```

### 3. 启动开发服务器

```bash
# 方法一：使用npm脚本
npm start

# 方法二：直接运行Python服务器
python3 -m http.server 8080
```

访问地址：http://localhost:8080

## 📦 打包成原生App

### Android打包

```bash
# 添加Android平台
npx cap add android

# 同步项目文件
npx cap sync

# 打开Android Studio
npx cap open android

# 或使用命令行构建
cd android && ./gradlew assembleRelease
```

### iOS打包

```bash
# 添加iOS平台
npx cap add ios

# 同步项目文件
npx cap sync

# 打开Xcode
npx cap open ios

# 或使用命令行构建
cd ios && xcodebuild -workspace VegetableReceipt.xcworkspace -scheme VegetableReceipt -configuration Release build
```

## 🌐 网络功能配置

### 1. 天气API配置

项目使用OpenWeatherMap API获取天气数据：

1. 访问 https://openweathermap.org/api 注册账号
2. 获取API Key
3. 在 `js/api.js` 文件中替换 `WEATHER_API_KEY`

```javascript
const WEATHER_API_KEY = 'your_actual_api_key';
```

### 2. 云端存储配置

项目支持云端数据备份和恢复功能：

- 配置API服务器地址：`js/api.js` 中的 `API_BASE_URL`
- 实现云端存储服务后即可使用备份/恢复功能

### 3. 用户认证

系统内置用户认证功能，支持：
- 用户注册和登录
- 用户激活审核
- 多设备登录管理

## 🔧 项目结构

```
.
├── index.html          # 主应用页面
├── manifest.json       # PWA配置
├── service-worker.js   # 服务工作者
├── package.json        # 项目依赖配置
├── capacitor.config.json  # Capacitor配置
├── js/
│   └── api.js          # 网络请求API模块
├── icons/              # 应用图标
└── assets/             # 静态资源
```

## 📝 功能特性

- ✅ 商品管理（添加、编辑、删除商品）
- ✅ 销售管理（快速选品、小票打印）
- ✅ 数据统计（销售报表、营业额统计）
- ✅ 用户管理（登录、注册、权限管理）
- ✅ 云端备份（数据同步、恢复）
- ✅ 离线支持（Service Worker缓存）
- ✅ 天气查询（可选功能）

## 🛠️ 常用命令

| 命令 | 说明 |
|------|------|
| `npm start` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npx cap add [android/ios]` | 添加平台 |
| `npx cap sync` | 同步项目文件 |
| `npx cap open [android/ios]` | 打开开发工具 |

## 📄 许可证

MIT License

## 📞 技术支持

如有问题，请联系开发者。