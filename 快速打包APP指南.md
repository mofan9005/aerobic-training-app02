# 有氧训练助手 - 快速打包 APP 指南

## 🎯 目标

将 aerobic-training-uniapp 打包成 Android APP，调用已配置的 OCR 后端。

## 📋 前提条件检查

- ✅ 百度 OCR API 已配置（API Key: KRv55taf...）
- ✅ OCR 后端已开发完成（端口 8000）
- ✅ UniApp 项目代码完整

## 🚀 最快方案：HBuilderX 云打包

### 步骤 1：准备后端部署

APP 需要访问公网 API，有两个选择：

#### 选项 A：使用云服务器（推荐，稳定）

如果你有云服务器（阿里云/腾讯云等）：

```bash
# 1. 上传后端代码到服务器
scp -r ocr-backend/ user@your-server:/path/to/

# 2. 在服务器上启动
cd /path/to/ocr-backend
npm install
pm2 start index.js --name ocr-backend

# 3. 配置 Nginx 反向代理（可选）
# 访问地址：http://your-server-ip:8000/api/ocr
```

#### 选项 B：使用 Vercel（免费，但需要账号）

```bash
# 1. 登录 Vercel
vercel login

# 2. 部署
cd ocr-backend
vercel --prod

# 3. 获取 URL（例如）
# https://ocr-backend-xxx.vercel.app/api/ocr
```

#### 选项 C：使用内网穿透（临时测试）

如果只是临时测试，可以使用内网穿透：

**使用 ngrok**：
```bash
# 1. 下载安装 ngrok
# https://ngrok.com/download

# 2. 启动后端（本地）
cd ocr-backend
node index.js  # 运行在 8000 端口

# 3. 启动 ngrok
ngrok http 8000

# 4. 获得公网地址（例如）
# https://abc123.ngrok.io
```

**使用 Cloudflare Tunnel**（推荐，免费稳定）：
```bash
# 1. 安装 cloudflared
# https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/install-and-setup/installation/

# 2. 启动隧道
cloudflared tunnel --url http://localhost:8000

# 3. 获得公网地址
# https://xyz.trycloudflare.com
```

### 步骤 2：配置 APP 访问后端

获得后端公网地址后（例如 `https://your-api.com`），需要修改 UniApp 代码。

#### 修改 OCR 调用地址

打开 `/home/coder/article-project/aerobic-training-uniapp/pages/ocr-analysis/ocr-analysis.vue`

找到 `callCloudOCR` 方法（约第 300 行），修改为：

```javascript
// 调用云端OCR API
async callCloudOCR(imagePath) {
    try {
        // 上传图片到后端 OCR API
        const uploadTask = uni.uploadFile({
            url: 'https://your-api.com/api/ocr',  // 替换为你的后端地址
            filePath: imagePath,
            name: 'image',
            success: (uploadRes) => {
                const data = JSON.parse(uploadRes.data);
                if (data.success) {
                    return data.text;
                } else {
                    throw new Error('OCR识别失败');
                }
            },
            fail: (err) => {
                throw new Error('上传失败: ' + err.errMsg);
            }
        });

        return new Promise((resolve, reject) => {
            uploadTask.then(res => {
                const data = JSON.parse(res.data);
                if (data.success) {
                    resolve(data.text);
                } else {
                    reject(new Error('OCR识别失败'));
                }
            }).catch(reject);
        });
    } catch (error) {
        console.error('OCR调用错误:', error);
        throw error;
    }
}
```

### 步骤 3：使用 HBuilderX 打包 APP

#### 3.1 下载安装 HBuilderX

1. 访问：https://www.dcloud.io/hbuilderx.html
2. 下载 **App 开发版**
3. 安装并启动

#### 3.2 导入项目

1. 菜单：文件 → 导入 → 从本地目录导入
2. 选择：`/home/coder/article-project/aerobic-training-uniapp`
3. 等待项目加载完成

#### 3.3 配置 manifest.json

在 HBuilderX 中打开 `manifest.json`（可视化界面）：

**基础配置**：
- 应用名称：`有氧训练助手`
- 应用版本名称：`1.0.0`
- 应用版本号：`100`

**App 图标配置**：
- 准备 1024x1024 的 PNG 图标
- 在 manifest.json 中配置图标路径

**App 权限配置**（已配置，确认即可）：
- ✅ Camera（相机）
- ✅ Gallery（相册）
- ✅ Storage（存储）
- ✅ Internet（网络）

#### 3.4 云打包

1. 菜单：发行 → 原生App-云打包
2. 选择打包类型：
   - ✅ Android
   - 打包方式：**使用 DCloud 公共测试证书**（测试用）
3. 点击 **打包**

#### 3.5 等待打包完成

- 预计时间：10-30 分钟
- 查看进度：HBuilderX 控制台
- 打包成功后会自动下载 APK

#### 3.6 安装测试

1. 下载 APK 文件到手机
2. 允许安装未知来源应用
3. 安装并打开
4. 测试 OCR 功能

---

## 🔧 方案对比

### 方案 A：云服务器部署后端（推荐生产环境）

**优势**：
- ✅ 稳定可靠
- ✅ 性能好
- ✅ 长期使用

**成本**：
- 云服务器：约 100-300 元/月

### 方案 B：Vercel 部署后端（推荐开发测试）

**优势**：
- ✅ 免费额度（Hobby 计划）
- ✅ 自动 HTTPS
- ✅ 全球 CDN

**限制**：
- ⚠️ 每月调用次数限制
- ⚠️ Serverless 冷启动

### 方案 C：内网穿透（推荐临时测试）

**优势**：
- ✅ 快速开始
- ✅ 无需服务器

**限制**：
- ❌ 不稳定（临时 URL）
- ❌ 不适合生产

---

## 💡 我的建议

### 立即测试（今天）

使用 **Cloudflare Tunnel**（免费内网穿透）：

```bash
# 1. 下载 cloudflared
wget https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64
chmod +x cloudflared-linux-amd64
mv cloudflared-linux-amd64 /usr/local/bin/cloudflared

# 2. 启动本地后端
cd /home/coder/article-project/aerobic-training-uniapp/ocr-backend
node index.js &

# 3. 启动隧道
cloudflared tunnel --url http://localhost:8000
```

获得公网 URL 后（例如 `https://abc-xyz.trycloudflare.com`）：

1. 修改 `ocr-analysis.vue` 中的 API 地址
2. 使用 HBuilderX 打包 APP
3. 安装到手机测试

### 正式部署（上线）

使用 **Vercel** 部署后端：

```bash
# 在 Vercel Dashboard 手动上传 ocr-backend 文件夹
# 配置环境变量（百度 OCR API Key）
# 获得稳定的生产 URL
```

---

## 📱 APP 打包检查清单

### 打包前

- [ ] 后端已部署到公网（获得 API URL）
- [ ] 修改 `ocr-analysis.vue` 中的 API 地址
- [ ] 测试后端 API 可访问（curl 测试）
- [ ] 准备应用图标（1024x1024 PNG）
- [ ] manifest.json 配置完整

### 打包中

- [ ] 使用 HBuilderX 导入项目
- [ ] 选择云打包（Android）
- [ ] 使用测试证书
- [ ] 等待打包完成

### 打包后

- [ ] 下载 APK
- [ ] 安装到手机
- [ ] 测试所有功能
- [ ] 特别测试 OCR 识别

---

## ❓ 常见问题

### Q: 如何快速获得后端公网地址？

**A**：使用 Cloudflare Tunnel（最快）：
```bash
cloudflared tunnel --url http://localhost:8000
# 立即获得 https://xxx.trycloudflare.com
```

### Q: APP 打包要多久？

**A**：云打包通常 10-30 分钟，取决于服务器繁忙程度。

### Q: 需要开发者账号吗？

**A**：测试包不需要。正式发布需要：
- Android：免费（Google Play 25美元一次性）
- iOS：付费（Apple 688元/年）

### Q: APK 能直接分发吗？

**A**：可以，通过：
- 第三方应用商店（应用宝、豌豆荚等）
- 自己的网站下载
- 微信/QQ 传文件

---

## 🎯 下一步行动

### 选择一个方案：

**方案 A：立即测试（推荐）**
```bash
# 使用 Cloudflare Tunnel
cloudflared tunnel --url http://localhost:8000
# 获得 URL → 修改代码 → 打包 APP
```

**方案 B：稳定部署**
```bash
# 部署到 Vercel
# 需要登录 Vercel 账号
```

**告诉我你选择哪个方案，我帮你继续配置！** 🚀
