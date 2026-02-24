# 有氧训练助手 - APP 打包完整指南

## 🎯 目标

将 aerobic-training-uniapp 打包成可用的 Android APP，集成百度 OCR 功能。

---

## ✅ 已完成

- ✅ 百度 OCR API 配置（API Key 和 Secret Key）
- ✅ OCR 后端代码开发完成（ocr-backend/）
- ✅ UniApp 前端代码已修改，支持真实 OCR API 调用
- ✅ OCR 解析工具完善（支持多种格式）

---

## 📋 完整流程（3 步完成）

### 第一步：部署 OCR 后端到公网（30 分钟）

#### 方案 A：使用 Render.com（推荐，完全免费）

**1. 注册账号**
- 访问：https://render.com
- 点击 **Sign Up**
- 选择 **GitHub** 登录（推荐）或邮箱注册

**2. 创建 Web Service**
- 登录后，点击 **New** → **Web Service**
- 选择 **Public Git repository** 或 **Deploy without Git**

**3. 上传代码**

如果选择 **Deploy without Git**：
- 将以下文件打包上传：
  ```
  /home/coder/article-project/aerobic-training-uniapp/ocr-backend/
  ├── index.js
  ├── package.json
  ├── .env.example
  ├── .gitignore
  └── vercel.json
  ```

**4. 配置服务**
- **Name**: `aerobic-ocr-backend`
- **Environment**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `node index.js`

**5. 设置环境变量**

点击 **Environment** 标签，添加：

```
BAIDU_OCR_API_KEY=KRv55tafLskFzJuKV79ScoWb
BAIDU_OCR_SECRET_KEY=LzYATie4lwfWUB3am6m7wVZF5HWpSdp2
PORT=10000
NODE_ENV=production
ALLOWED_ORIGINS=*
```

**6. 部署**
- 点击 **Create Web Service**
- 等待部署完成（5-10 分钟）
- 部署成功后，会显示 URL，例如：
  ```
  https://aerobic-ocr-backend.onrender.com
  ```

**7. 测试后端**

在浏览器访问：
```
https://aerobic-ocr-backend.onrender.com/health
```

应该返回：
```json
{"status":"ok","service":"OCR Backend","timestamp":"2026-02-24T..."}
```

**8. 记录 API 地址**

你的 OCR API 地址是：
```
https://aerobic-ocr-backend.onrender.com/api/ocr
```

---

#### 方案 B：使用 Railway.app（推荐，$5/月免费额度）

**1. 注册账号**
- 访问：https://railway.app
- 使用 GitHub 登录

**2. 创建项目**
- Dashboard → **New Project**
- 选择 **Empty Project**

**3. 添加服务**
- 点击 **+ New**
- 选择 **GitHub Repo**（推送代码到 GitHub）或 **Empty Service**

**4. 部署代码**

使用 Railway CLI（推荐）：
```bash
# 安装 Railway CLI
npm install -g @railway/cli

# 登录
railway login

# 进入后端目录
cd /home/coder/article-project/aerobic-training-uniapp/ocr-backend

# 初始化项目
railway init

# 部署
railway up
```

**5. 配置环境变量**

在 Railway Dashboard：
- 进入项目 → **Variables**
- 添加所有环境变量（同 Render）

**6. 生成域名**
- Settings → **Domains**
- 点击 **Generate Domain**
- 获得 URL，例如：
  ```
  https://aerobic-ocr-backend-production.up.railway.app
  ```

---

### 第二步：更新 APP 代码中的 API 地址（5 分钟）

**1. 打开文件**

在编辑器中打开：
```
/home/coder/article-project/aerobic-training-uniapp/pages/ocr-analysis/ocr-analysis.vue
```

**2. 找到第 306 行**

找到这一行：
```javascript
const OCR_API_URL = 'https://your-backend-url.com/api/ocr';
```

**3. 替换为你的后端地址**

将 `https://your-backend-url.com/api/ocr` 替换为：

**如果使用 Render**：
```javascript
const OCR_API_URL = 'https://aerobic-ocr-backend.onrender.com/api/ocr';
```

**如果使用 Railway**：
```javascript
const OCR_API_URL = 'https://aerobic-ocr-backend-production.up.railway.app/api/ocr';
```

**4. 保存文件**

确保保存所有更改。

---

### 第三步：使用 HBuilderX 打包 APP（1 小时）

#### 1. 下载安装 HBuilderX

**下载地址**：https://www.dcloud.io/hbuilderx.html

选择版本：
- **App 开发版**（推荐）
- 或 **标准版**

支持系统：
- Windows
- macOS
- Linux

**安装步骤**：
1. 下载压缩包
2. 解压到任意目录
3. 双击运行 `HBuilderX.exe`（Windows）或 `HBuilderX.app`（macOS）

#### 2. 导入项目

1. 打开 HBuilderX
2. 菜单：**文件** → **导入** → **从本地目录导入**
3. 选择目录：
   ```
   /home/coder/article-project/aerobic-training-uniapp
   ```
4. 点击 **选择**
5. 等待项目加载完成

#### 3. 配置 manifest.json

在左侧项目列表中，双击打开 `manifest.json`，会显示可视化配置界面。

**基础配置**：
- 应用名称：`有氧训练助手`
- 应用版本名称：`1.0.0`
- 应用版本号：`100`
- 应用描述：`Zone 2 有氧训练助手 - 科学训练，健康生活`

**App 图标配置**：
- 准备一个 1024x1024 的 PNG 图标
- 点击 **App 图标配置**
- 上传图标文件

如果没有图标，可以暂时跳过，使用默认图标。

**App 启动界面配置**（可选）：
- 准备启动图片（不同尺寸）
- 配置启动画面

**App 权限配置**（已配置，确认即可）：

在 `manifest.json` 源码视图中，确认以下权限：
```json
"permissions": [
    "<uses-permission android:name=\"android.permission.CAMERA\"/>",
    "<uses-permission android:name=\"android.permission.READ_EXTERNAL_STORAGE\"/>",
    "<uses-permission android:name=\"android.permission.WRITE_EXTERNAL_STORAGE\"/>",
    "<uses-permission android:name=\"android.permission.INTERNET\"/>"
]
```

#### 4. 云打包

**步骤**：

1. 菜单：**发行** → **原生App-云打包**

2. 选择打包平台：
   - ✅ **Android**（勾选）
   - ⬜ iOS（需要 macOS 和苹果开发者账号，暂不勾选）

3. Android 打包配置：
   - **打包类型**：
     - 选择 **使用 DCloud 公用测试证书**（测试用）
     - 或 **使用自有证书**（正式发布用）

4. 其他配置（可选）：
   - **广告标识**：不勾选
   - **模块配置**：默认即可

5. 点击 **打包**

#### 5. 等待打包完成

- 打包时间：通常 10-30 分钟
- 查看进度：HBuilderX 底部控制台
- 打包状态：
  - 排队中...
  - 打包中...
  - 打包成功！

#### 6. 下载 APK

打包成功后：
1. HBuilderX 会弹出提示：**打包成功，是否下载？**
2. 点击 **下载**
3. APK 文件保存到本地

或手动下载：
1. 访问 HBuilderX 控制台显示的下载链接
2. 下载 APK 文件

#### 7. 安装测试

**方法 1：直接安装到手机**
1. 将 APK 文件传输到手机（USB、微信、QQ等）
2. 在手机上找到 APK 文件
3. 点击安装
4. 如果提示"未知来源"，需要在设置中允许安装未知应用
5. 安装完成后，打开 APP

**方法 2：使用 adb 安装**
```bash
# 连接手机到电脑（开启 USB 调试）
adb install your-app.apk
```

---

## 🧪 测试 APP 功能

### 测试清单

安装 APP 后，逐一测试：

#### 1. 基础功能
- [ ] APP 能否正常启动
- [ ] 界面是否正常显示
- [ ] 底部标签栏切换正常

#### 2. 心率计算功能
- [ ] 进入"心率计算"页面
- [ ] 输入年龄和静息心率
- [ ] 点击"计算心率区间"
- [ ] 查看计算结果是否正确

#### 3. OCR 识别功能（重点）
- [ ] 进入"截图复盘"页面
- [ ] 点击"上传运动截图"
- [ ] 选择相机拍照或相册选择
- [ ] 上传一张运动截图（Apple Fitness、Keep等）
- [ ] 等待 OCR 识别（2-5 秒）
- [ ] 查看识别结果：
  - [ ] 距离
  - [ ] 配速
  - [ ] 平均心率
  - [ ] 步频
  - [ ] 日期
- [ ] 识别准确率是否满意

#### 4. 数据管理
- [ ] 保存训练记录
- [ ] 查看历史记录
- [ ] 查看训练趋势图（需要 2 条以上记录）
- [ ] 编辑/删除记录

#### 5. 知识科普
- [ ] 进入"教育资源"页面
- [ ] 查看 Zone 2 训练原理

---

## 🔧 常见问题及解决方案

### Q1: 后端部署失败

**现象**：Render/Railway 部署失败

**排查**：
1. 检查 `package.json` 是否存在
2. 检查环境变量是否正确配置
3. 查看部署日志错误信息
4. 确认 `index.js` 中的端口配置：
   ```javascript
   const PORT = process.env.PORT || 10000;
   ```

### Q2: OCR 识别失败

**现象**：APP 提示"OCR识别失败"或"网络错误"

**排查**：
1. **测试后端是否正常**
   ```bash
   curl https://你的后端地址/health
   ```
   应返回 `{"status":"ok",...}`

2. **检查 API 地址是否正确**
   - 打开 `ocr-analysis.vue` 第 306 行
   - 确认 `OCR_API_URL` 是你的后端地址
   - 确保地址以 `/api/ocr` 结尾

3. **检查手机网络**
   - 确保手机已联网
   - 尝试在浏览器访问后端地址

4. **查看 APP 日志**（HBuilderX 真机调试）
   - 菜单：运行 → 运行到手机或模拟器
   - 查看控制台日志

### Q3: 打包失败

**现象**：HBuilderX 云打包失败

**排查**：
1. 检查 `manifest.json` 配置是否正确
2. 更新 HBuilderX 到最新版本
3. 查看控制台错误信息
4. 尝试重新打包

### Q4: APK 无法安装

**现象**：手机提示"解析包时出现问题"

**解决**：
1. 确认 Android 版本 ≥ 5.0（API Level 21）
2. 重新下载 APK（可能下载损坏）
3. 清理手机存储空间

### Q5: 相机/相册无法打开

**现象**：点击上传截图无反应

**解决**：
1. 检查 APP 权限
   - 设置 → 应用管理 → 有氧训练助手 → 权限
   - 允许 **相机** 和 **存储** 权限
2. 重启 APP

---

## 📱 发布到应用商店（可选）

### Android 应用商店

**国内**：
- 应用宝（腾讯）
- 华为应用市场
- 小米应用商店
- OPPO 软件商店
- vivo 应用商店

**国外**：
- Google Play（需要 $25 开发者账号）

**步骤**：
1. 注册开发者账号
2. 准备应用资料（图标、截图、描述）
3. 上传 APK
4. 填写应用信息
5. 提交审核
6. 审核通过后发布

### iOS App Store

**要求**：
- macOS 电脑
- Apple 开发者账号（$99/年）
- 使用 Xcode 打包

**步骤**：
1. 使用 HBuilderX 打包 iOS（需要证书）
2. 使用 Application Loader 上传到 App Store Connect
3. 填写应用信息
4. 提交审核

---

## 🎯 总结

### 必须完成的步骤

1. ✅ **部署后端**（Render/Railway）→ 获得 API 地址
2. ✅ **修改代码**（ocr-analysis.vue 第 306 行）→ 填入 API 地址
3. ✅ **下载 HBuilderX** → 导入项目
4. ✅ **云打包** → 下载 APK
5. ✅ **安装测试** → 验证功能

### 预计时间

- 部署后端：30 分钟
- 修改代码：5 分钟
- 下载 HBuilderX：10 分钟
- 打包 APP：30-60 分钟
- 测试：30 分钟

**总计**：约 2-3 小时

---

## 📞 需要帮助？

### 文档位置

- 本指南：`/home/coder/article-project/aerobic-training-uniapp/APP打包完整指南.md`
- OCR集成指南：`/home/coder/article-project/aerobic-training-uniapp/集成真实OCR-修改指南.md`
- 后端部署指南：`/home/coder/article-project/aerobic-training-uniapp/ocr-backend/部署到Vercel.md`

### 技术支持

- HBuilderX 官方文档：https://uniapp.dcloud.io/
- HBuilderX 社区：https://ask.dcloud.net.cn/
- Render 文档：https://render.com/docs
- Railway 文档：https://docs.railway.app/

---

**🚀 现在开始第一步：部署后端到 Render.com！**

访问 https://render.com 注册账号，然后按照上面的步骤操作。

完成后，记得将获得的 API 地址告诉我，我帮你更新代码！
