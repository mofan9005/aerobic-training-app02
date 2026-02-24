# 集成真实 OCR 后端 - 代码修改指南

## 📍 当前状态

项目现在使用的是**模拟 OCR**（`simulateOCRResult()`），需要修改为调用真实的百度 OCR 后端。

## 🎯 修改目标

让 APP 调用部署好的 OCR 后端 API：`http://你的服务器地址:8000/api/ocr`

---

## 📝 代码修改步骤

### 步骤 1：修改 `callCloudOCR` 方法

打开文件：`/home/coder/article-project/aerobic-training-uniapp/pages/ocr-analysis/ocr-analysis.vue`

找到第 300 行左右的 `callCloudOCR` 方法，替换为：

```javascript
// 调用云端OCR API
async callCloudOCR(imagePath) {
	return new Promise((resolve, reject) => {
		// 配置后端 API 地址
		// ⚠️ 重要：部署后端后，修改这里的 URL
		const OCR_API_URL = 'https://你的后端地址/api/ocr';

		// 使用 uni.uploadFile 上传图片到后端
		uni.uploadFile({
			url: OCR_API_URL,
			filePath: imagePath,
			name: 'image',
			timeout: 30000, // 30秒超时

			success: (res) => {
				try {
					const data = JSON.parse(res.data);

					if (data.success && data.text) {
						console.log('OCR识别成功:', data.text);
						resolve(data.text);
					} else {
						console.error('OCR返回错误:', data);
						reject(new Error(data.error || 'OCR识别失败'));
					}
				} catch (error) {
					console.error('解析OCR响应失败:', error);
					reject(new Error('解析响应失败'));
				}
			},

			fail: (error) => {
				console.error('OCR请求失败:', error);
				reject(new Error(`网络错误: ${error.errMsg || '未知错误'}`));
			}
		});
	});
}
```

### 步骤 2：删除或注释模拟 OCR 方法

找到 `simulateOCRResult` 方法（约第 314 行），可以注释掉或删除：

```javascript
// 模拟OCR识别结果 (用于测试) - 已弃用，使用真实API
// simulateOCRResult() {
//     // ... 原有代码
// }
```

---

## 🌐 后端部署方案

### 方案 A：使用免费的 Render.com（推荐）

**优势**：
- ✅ 完全免费
- ✅ 自动 HTTPS
- ✅ 不需要信用卡

**步骤**：

1. **注册 Render 账号**
   - 访问：https://render.com
   - 使用 GitHub 登录

2. **创建 Web Service**
   - 点击 **New** → **Web Service**
   - 连接 GitHub 仓库（或手动上传代码）

3. **配置服务**
   - Name: `aerobic-ocr-backend`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `node index.js`

4. **设置环境变量**
   ```
   BAIDU_OCR_API_KEY=KRv55tafLskFzJuKV79ScoWb
   BAIDU_OCR_SECRET_KEY=LzYATie4lwfWUB3am6m7wVZF5HWpSdp2
   PORT=10000
   NODE_ENV=production
   ALLOWED_ORIGINS=*
   ```

5. **部署**
   - 点击 **Create Web Service**
   - 等待部署完成（约 5-10 分钟）

6. **获取 URL**
   - 示例：`https://aerobic-ocr-backend.onrender.com`
   - API 地址：`https://aerobic-ocr-backend.onrender.com/api/ocr`

### 方案 B：使用 Railway.app（推荐）

**优势**：
- ✅ $5 免费额度/月
- ✅ 部署速度快
- ✅ 自动 HTTPS

**步骤**：

1. **注册 Railway 账号**
   - 访问：https://railway.app
   - 使用 GitHub 登录

2. **创建新项目**
   - Dashboard → **New Project**
   - 选择 **Deploy from GitHub repo**（或 Empty Project）

3. **上传代码**
   ```bash
   # 方法 1：使用 GitHub
   # 推送 ocr-backend 到 GitHub
   # 在 Railway 中选择仓库

   # 方法 2：使用 Railway CLI
   npm install -g @railway/cli
   railway login
   cd /home/coder/article-project/aerobic-training-uniapp/ocr-backend
   railway init
   railway up
   ```

4. **配置环境变量**
   - Settings → Variables
   - 添加所有环境变量

5. **获取域名**
   - Settings → Domains → Generate Domain
   - 示例：`https://aerobic-ocr-backend-production.up.railway.app`

### 方案 C：使用 Vercel（需要账号）

见之前的 `部署到Vercel.md` 文档。

---

## 🔧 完整配置示例

### 1. 后端环境变量（.env）

```env
# 百度OCR API配置
BAIDU_OCR_API_KEY=KRv55tafLskFzJuKV79ScoWb
BAIDU_OCR_SECRET_KEY=LzYATie4lwfWUB3am6m7wVZF5HWpSdp2

# 服务器配置
PORT=10000  # Render 使用 10000，Railway 自动分配
NODE_ENV=production

# CORS配置（允许所有来源，APP调用）
ALLOWED_ORIGINS=*
```

### 2. 前端配置（ocr-analysis.vue）

```javascript
// 第 300 行左右
async callCloudOCR(imagePath) {
	return new Promise((resolve, reject) => {
		// ⚠️ 替换为你的后端地址
		const OCR_API_URL = 'https://aerobic-ocr-backend.onrender.com/api/ocr';

		uni.uploadFile({
			url: OCR_API_URL,
			filePath: imagePath,
			name: 'image',
			timeout: 30000,
			success: (res) => {
				try {
					const data = JSON.parse(res.data);
					if (data.success && data.text) {
						resolve(data.text);
					} else {
						reject(new Error(data.error || 'OCR识别失败'));
					}
				} catch (error) {
					reject(new Error('解析响应失败'));
				}
			},
			fail: (error) => {
				reject(new Error(`网络错误: ${error.errMsg}`));
			}
		});
	});
}
```

---

## 📱 打包 APP 完整流程

### 1. 部署后端

选择方案 A/B/C 之一，获得后端 URL。

### 2. 修改代码

将 `OCR_API_URL` 改为你的后端地址。

### 3. 打包 APP

使用 HBuilderX：
1. 导入项目
2. 发行 → 原生App-云打包
3. 选择 Android
4. 使用测试证书
5. 点击打包

### 4. 测试

1. 下载 APK
2. 安装到手机
3. 上传运动截图
4. 测试 OCR 识别

---

## ✅ 测试检查清单

### 后端测试

```bash
# 测试健康检查
curl https://你的后端地址/health

# 应返回
{"status":"ok","service":"OCR Backend","timestamp":"..."}
```

```bash
# 测试 OCR API
curl -X POST https://你的后端地址/api/ocr \
  -F "image=@test.png"

# 应返回
{"success":true,"text":"识别的文字...","lines":10}
```

### APP 测试

- [ ] 能否正常打开
- [ ] 心率计算功能正常
- [ ] 能否选择图片
- [ ] OCR 识别是否成功
- [ ] 识别结果是否准确
- [ ] 数据是否正确解析
- [ ] 趋势图是否显示

---

## 🚨 常见问题

### Q: APP 提示"网络错误"

**A**：检查：
1. 后端是否正常运行（访问 `/health`）
2. 后端 URL 是否正确
3. 手机是否联网
4. CORS 配置是否正确

### Q: OCR 识别失败

**A**：检查：
1. 图片是否成功上传
2. 百度 OCR API 配额是否用完
3. 后端日志有无错误
4. 图片格式是否支持

### Q: 打包失败

**A**：检查：
1. manifest.json 配置是否正确
2. HBuilderX 版本是否最新
3. 查看打包日志错误信息

---

## 🎯 推荐行动路径

### 今天（2小时）

1. ✅ 注册 Render.com 账号
2. ✅ 部署 OCR 后端
3. ✅ 获得后端 URL
4. ✅ 修改 `ocr-analysis.vue` 中的 API 地址

### 明天（2小时）

1. ✅ 下载安装 HBuilderX
2. ✅ 导入项目
3. ✅ 云打包 APP
4. ✅ 下载 APK 测试

### 后天（1小时）

1. ✅ 完善功能
2. ✅ 修复 Bug
3. ✅ 准备发布

---

**需要我帮你注册 Render 账号并部署后端吗？** 🚀
