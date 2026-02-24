# 📱 HBuilderX 编译原生APP指南

## 🎯 快速开始

### 方法1：本地自定义基座（推荐调试）

#### 步骤1：安装 HBuilderX
1. 下载 HBuilderX：https://www.dcloud.io/hbuilderx.html
2. 选择"标准版"或"App开发版"
3. 安装完成后启动

#### 步骤2：导入项目
```
1. 打开 HBuilderX
2. 文件 → 导入 → 从本地目录导入
3. 选择：/home/coder/article-project/aerobic-training-uniapp
4. 点击"选择"
```

#### 步骤3：运行到手机
```
1. 用数据线连接手机
2. 手机开启"USB调试"和"USB安装"
3. 运行 → 运行到手机或模拟器 → Android/iOS设备
4. 等待编译完成（首次较慢）
```

**优点：**
- ✅ 实时调试
- ✅ 热更新
- ✅ 快速测试

**缺点：**
- ⚠️ 有"HBuilder"角标
- ⚠️ 功能受限（部分原生能力）

---

### 方法2：云端打包（推荐发布）⭐

#### 步骤1：配置应用信息

**修改 manifest.json：**
```json
{
  "name": "有氧训练助手",
  "appid": "__UNI__AEROBIC",  // DCloud会自动分配
  "versionName": "1.0.0",
  "versionCode": "100"
}
```

#### 步骤2：云端打包

**Android打包：**
```
1. HBuilderX → 发行 → 原生App-云打包
2. 选择平台：Android
3. 打包配置：
   ✅ 使用DCloud老版证书（测试用）
   或
   ✅ 使用自有证书（正式发布）
4. 点击"打包"
5. 等待5-10分钟
6. 下载APK文件
```

**iOS打包：**
```
1. HBuilderX → 发行 → 原生App-云打包
2. 选择平台：iOS
3. 需要：
   - Apple开发者账号
   - 证书 (.p12)
   - 描述文件 (.mobileprovision)
4. 点击"打包"
5. 下载IPA文件
```

**优点：**
- ✅ 完整APP功能
- ✅ 无角标
- ✅ 可发布到应用商店

**缺点：**
- ⏳ 打包需要等待
- 💰 iOS需要开发者账号（$99/年）

---

### 方法3：本地离线打包（高级）

适合需要深度定制的开发者。

#### Android Studio 离线打包
```
1. HBuilderX → 发行 → 本地打包 → 生成本地打包App资源
2. 下载Android离线SDK
3. 导入到Android Studio
4. 配置gradle
5. 编译APK
```

#### Xcode 离线打包
```
1. HBuilderX → 发行 → 本地打包 → 生成本地打包App资源
2. 下载iOS离线SDK
3. 导入到Xcode
4. 配置证书
5. 编译IPA
```

---

## 🔧 详细配置说明

### manifest.json 关键配置

```json
{
  "app-plus": {
    "modules": {
      "Camera": {},      // 相机功能
      "Gallery": {},     // 相册功能
      "Storage": {}      // 本地存储
    },
    "distribute": {
      "android": {
        "permissions": [
          "CAMERA",              // 相机权限
          "READ_EXTERNAL_STORAGE",  // 读取存储
          "WRITE_EXTERNAL_STORAGE", // 写入存储
          "INTERNET"             // 网络权限
        ],
        "minSdkVersion": 21,   // Android 5.0+
        "targetSdkVersion": 30  // Android 11
      },
      "ios": {
        "privacyDescription": {
          "NSCameraUsageDescription": "需要使用相机拍摄训练截图",
          "NSPhotoLibraryUsageDescription": "需要访问相册选择训练截图"
        }
      }
    }
  }
}
```

---

## 📋 打包前检查清单

### 必须项
- [ ] manifest.json 配置完整
- [ ] appid 已获取（DCloud后台）
- [ ] 应用图标已准备（1024x1024）
- [ ] 启动图已准备（各尺寸）
- [ ] 权限说明文字已填写

### 推荐项
- [ ] 测试所有功能正常
- [ ] 检查页面跳转无误
- [ ] 数据存储读取正常
- [ ] 图片上传功能测试

### Android特有
- [ ] 签名证书已准备（正式发布）
- [ ] 包名已设置（如：com.aerobic.training）
- [ ] 目标版本匹配（targetSdkVersion）

### iOS特有
- [ ] Apple开发者账号
- [ ] 开发/发布证书
- [ ] AppID已创建
- [ ] 描述文件已下载

---

## 🎨 应用图标和启动图

### 图标尺寸要求

**Android：**
- 1024×1024（应用市场）
- 512×512（高清图标）
- 192×192（xxxhdpi）
- 144×144（xxhdpi）
- 96×96（xhdpi）
- 72×72（hdpi）
- 48×48（mdpi）

**iOS：**
- 1024×1024（App Store）
- 180×180（iPhone @3x）
- 120×120（iPhone @2x）
- 87×87（iPhone @3x通知）
- 58×58（iPhone @2x通知）

### 快速生成工具
- https://icon.wuruihong.com/
- https://ape-icon.com/

---

## 🚀 云打包步骤详解

### 1. 注册DCloud账号
```
访问：https://dev.dcloud.net.cn/
注册 → 登录 → 获取AppID
```

### 2. 在HBuilderX中登录
```
HBuilderX右上角 → 登录 → 输入账号密码
```

### 3. 获取AppID
```
manifest.json → 基础配置 → uni-app应用标识(AppID)
点击"重新获取" → 自动填充
```

### 4. 配置打包参数

**Android测试包（使用DCloud证书）：**
```
发行 → 原生App-云打包
✅ Android
✅ 使用DCloud老版证书
打包
```

**Android正式包（使用自有证书）：**
```
1. 生成证书：
   keytool -genkey -alias aerobic -keyalg RSA -keysize 2048 \
   -validity 36500 -keystore aerobic.keystore

2. 打包时选择：
   ✅ 使用自有证书
   证书文件：aerobic.keystore
   证书密码：你的密码
   证书别名：aerobic
```

### 5. 下载安装包
```
打包完成后：
控制台会显示下载链接 → 点击下载 → 传输到手机 → 安装
```

---

## 📱 真机测试步骤

### Android手机
```
1. 设置 → 关于手机 → 连续点击"版本号"7次（开启开发者模式）
2. 设置 → 开发者选项 → 开启"USB调试"和"USB安装"
3. 连接数据线到电脑
4. HBuilderX → 运行 → 运行到手机 → 选择你的设备
5. 等待编译安装（首次3-5分钟）
```

### iPhone
```
1. 需要Mac电脑 + Xcode
2. 信任开发者证书
3. HBuilderX → 运行 → iOS设备
4. 需要付费开发者账号
```

---

## ⚠️ 常见问题

### Q1: 云打包失败？
**A:** 检查以下几点：
- manifest.json语法是否正确
- 图片资源路径是否存在
- 模块配置是否完整
- 网络是否正常

### Q2: 真机运行白屏？
**A:**
- 检查pages.json首页配置
- 查看控制台报错信息
- 确认网络权限已开启

### Q3: Canvas不显示？
**A:**
- uni-app的Canvas需要特殊处理
- 使用canvas-id而非id
- 需要uni.createCanvasContext

### Q4: 图片上传失败？
**A:**
- 检查相机和存储权限
- Android 6.0+需要动态申请权限
- iOS需要在manifest.json中配置权限说明

---

## 🎯 推荐开发流程

### 开发阶段
```
1. 使用自定义基座调试（快速）
2. 边开发边测试
3. 热更新实时查看效果
```

### 测试阶段
```
1. 云打包测试版（使用DCloud证书）
2. 安装到多个设备测试
3. 收集反馈修改
```

### 发布阶段
```
1. 准备自有证书
2. 配置应用图标/启动图
3. 云打包正式版
4. 提交应用商店审核
```

---

## 📦 应用商店发布

### Android应用商店
- 华为应用市场
- 小米应用商店
- OPPO软件商店
- vivo应用商店
- 应用宝（腾讯）
- 豌豆荚

**所需材料：**
- APK文件
- 应用截图（3-5张）
- 应用介绍
- 隐私政策
- 软件著作权（部分商店需要）

### iOS App Store
**所需：**
- 开发者账号（$99/年）
- IPA文件
- 应用截图（多尺寸）
- 应用描述
- 隐私政策
- 审核周期：1-7天

---

## 💡 优化建议

### 1. 减小包体积
```
- 压缩图片资源
- 移除未使用的模块
- 使用webp格式图片
- 开启代码压缩
```

### 2. 提升性能
```
- 使用nvue页面（原生渲染）
- 图片懒加载
- 列表使用虚拟滚动
- 减少页面层级
```

### 3. 兼容性
```
- 测试多个Android版本（5.0 - 13）
- 测试多个iOS版本（11 - 16）
- 适配全面屏
- 适配深色模式
```

---

## 🔗 相关资源

- **HBuilderX下载：** https://www.dcloud.io/hbuilderx.html
- **uni-app文档：** https://uniapp.dcloud.net.cn/
- **插件市场：** https://ext.dcloud.net.cn/
- **DCloud开发者中心：** https://dev.dcloud.net.cn/
- **Android证书生成：** https://ask.dcloud.net.cn/article/35777
- **iOS证书申请：** https://ask.dcloud.net.cn/article/152

---

## 🎊 快速命令

### 生成Android证书
```bash
keytool -genkey -alias aerobic -keyalg RSA -keysize 2048 \
-validity 36500 -keystore aerobic.keystore
```

### 查看证书信息
```bash
keytool -list -v -keystore aerobic.keystore
```

---

**现在就开始编译你的第一个原生APP吧！** 🚀📱
