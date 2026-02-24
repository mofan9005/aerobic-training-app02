  # 有氧训练助手 - uni-app版本

## 📱 项目说明

这是一个基于uni-app开发的Zone 2有氧训练助手APP,从微信小程序迁移而来。

## ✨ 功能特性

### 1. 有氧学堂 📚
- Zone 2训练科学知识
- MAF 180训练法则
- 训练常见问题解答

### 2. 心率计算 💓
- 个性化心率区间计算
- 5个心率区间详解
- 训练建议生成

### 3. 截图复盘 📸
- **图片OCR识别**(使用Google ML Kit)
- 训练数据分析
- Zone 2判断
- 历史记录管理
- 进步追踪

## 🚀 开发环境

### 工具
- HBuilderX (推荐使用最新版本)
- 或 VSCode + uni-app插件

### 运行平台
- iOS
- Android
- 微信小程序(兼容)

## 📦 项目结构

```
aerobic-training-uniapp/
├── pages/                    # 页面
│   ├── education/           # 有氧学堂页面
│   ├── calculator/          # 心率计算页面
│   └── ocr-analysis/        # OCR分析页面
├── components/              # 组件
├── utils/                   # 工具函数
│   ├── heart-rate.js       # 心率计算工具
│   ├── ocr-parser.js       # OCR解析工具
│   └── analysis.js         # 数据分析工具
├── static/                  # 静态资源
│   ├── images/             # 图片
│   └── css/                # 样式
├── App.vue                  # 应用配置
├── manifest.json            # 应用清单
├── pages.json              # 页面配置
└── README.md               # 说明文档
```

## 🔧 开发步骤

### 1. 导入项目
1. 打开HBuilderX
2. 文件 -> 导入 -> 从本地目录导入
3. 选择项目目录

### 2. 运行到手机
1. 连接手机并开启USB调试
2. 运行 -> 运行到手机或模拟器 -> 运行到Android/iOS设备

### 3. 集成OCR功能

#### 方案A: 使用uni-app插件市场的OCR插件
1. 访问: https://ext.dcloud.net.cn
2. 搜索"OCR识别"
3. 选择合适的插件(如百度OCR、腾讯OCR)
4. 导入到项目
5. 在 `ocr-analysis.vue` 中调用插件

#### 方案B: 集成Google ML Kit (推荐)

**Android端集成:**
1. 在 `manifest.json` 中配置权限
2. 创建原生插件或使用第三方插件
3. 调用ML Kit Text Recognition API

**iOS端集成:**
1. 使用Vision Framework
2. 创建原生模块
3. 在uni-app中调用

**示例代码:**
```javascript
// pages/ocr-analysis/ocr-analysis.vue
async performOCR(imagePath) {
  try {
    // 调用原生OCR模块
    const OcrModule = uni.requireNativePlugin('OcrModule');

    const result = await OcrModule.recognize({
      path: imagePath
    });

    console.log('识别结果:', result.text);
    this.ocrText = result.text;
    this.parseOCRData(result.text);

  } catch (err) {
    console.error('OCR识别失败:', err);
    // 降级到手动输入
    this.showManualInputForm();
  }
}
```

## 📱 打包发布

### Android打包
1. HBuilderX -> 发行 -> 原生App-云打包
2. 选择Android平台
3. 填写应用信息和证书
4. 打包生成APK

### iOS打包
1. HBuilderX -> 发行 -> 原生App-云打包
2. 选择iOS平台
3. 填写应用信息和证书
4. 打包生成IPA

## 🎯 与小程序版本的差异

### API适配
| 小程序API | uni-app API | 说明 |
|-----------|-------------|------|
| wx.request | uni.request | 网络请求 |
| wx.setStorage | uni.setStorage | 本地存储 |
| wx.showToast | uni.showToast | 提示框 |
| wx.chooseImage | uni.chooseImage | 选择图片 |
| wx.cloud.* | 需要替换 | 云开发功能 |

### 主要改动
1. ✅ 移除了云开发依赖
2. ✅ 使用本地存储替代云数据库
3. ✅ 集成了原生OCR能力
4. ✅ API统一使用uni命名空间

## 🌟 OCR功能实现

### 当前状态
- ✅ 图片上传功能
- ✅ 手动输入模式(兜底方案)
- ⏳ 原生OCR集成(待完成)

### 下一步
1. 集成Google ML Kit OCR
2. 优化识别准确率
3. 添加识别结果缓存

## 📝 开发注意事项

### 1. 样式单位
- 使用rpx(响应式像素单位)
- 1rpx = 屏幕宽度/750

### 2. 条件编译
```javascript
// #ifdef APP-PLUS
// 仅APP端代码
// #endif

// #ifdef MP-WEIXIN
// 仅微信小程序代码
// #endif
```

### 3. 生命周期
```javascript
onLoad()    // 页面加载
onShow()    // 页面显示
onReady()   // 页面初次渲染完成
onHide()    // 页面隐藏
onUnload()  // 页面卸载
```

## 🔗 相关资源

- uni-app官方文档: https://uniapp.dcloud.net.cn
- 插件市场: https://ext.dcloud.net.cn
- Google ML Kit: https://developers.google.com/ml-kit/vision/text-recognition
- HBuilderX下载: https://www.dcloud.io/hbuilderx.html

## 📄 许可证

MIT License

## 👥 贡献

欢迎提交Issue和Pull Request!

---

**祝您训练愉快,健康进步!** 💪🏃‍♂️
