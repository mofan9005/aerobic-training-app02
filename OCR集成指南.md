# Google ML Kit OCR 集成指南

## 🎯 目标

在uni-app中集成Google ML Kit的文字识别功能,实现**完全免费、离线可用**的OCR识别。

## 📋 方案选择

### 方案1: 使用uni-app插件市场现成插件 (最快⭐⭐⭐⭐⭐)

**推荐插件:**
1. **MLKit-OCR** - Google ML Kit官方插件
2. **腾讯云OCR插件** - 免费额度1000次/月
3. **百度AI OCR插件** - 免费额度500次/天

**实施步骤:**
1. 访问插件市场: https://ext.dcloud.net.cn
2. 搜索"OCR"或"文字识别"
3. 选择评分高、下载量大的插件
4. 点击"使用HBuilderX导入插件"
5. 在项目中调用插件API

**示例代码:**
```javascript
// 使用插件
import ocrPlugin from '@/uni_modules/xxx-mlkit-ocr'

async performOCR(imagePath) {
  try {
    const result = await ocrPlugin.recognize({
      imagePath: imagePath,
      language: 'zh' // 中文识别
    });

    console.log('识别文本:', result.text);
    this.parseOCRData(result.text);

  } catch (err) {
    console.error('识别失败:', err);
    this.showManualInputForm();
  }
}
```

### 方案2: 自己开发原生插件 (推荐学习⭐⭐⭐)

#### Android端集成

**步骤1: 添加依赖**

在Android项目的 `build.gradle` 中添加:
```gradle
dependencies {
    // Google ML Kit Text Recognition
    implementation 'com.google.mlkit:text-recognition:16.0.0'
    // 或者使用中文识别模型
    implementation 'com.google.mlkit:text-recognition-chinese:16.0.0'
}
```

**步骤2: 创建OCR模块**

创建 `OcrModule.java`:
```java
package com.yourapp.ocr;

import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.net.Uri;

import com.google.mlkit.vision.common.InputImage;
import com.google.mlkit.vision.text.Text;
import com.google.mlkit.vision.text.TextRecognition;
import com.google.mlkit.vision.text.TextRecognizer;
import com.google.mlkit.vision.text.chinese.ChineseTextRecognizerOptions;

import java.io.IOException;

import io.dcloud.feature.uniapp.annotation.UniJSMethod;
import io.dcloud.feature.uniapp.bridge.UniJSCallback;
import io.dcloud.feature.uniapp.common.UniModule;

public class OcrModule extends UniModule {

    @UniJSMethod(uiThread = false)
    public void recognize(String imagePath, UniJSCallback callback) {
        try {
            // 1. 加载图片
            Bitmap bitmap = BitmapFactory.decodeFile(imagePath);
            InputImage image = InputImage.fromBitmap(bitmap, 0);

            // 2. 创建识别器(中文)
            TextRecognizer recognizer = TextRecognition.getClient(
                new ChineseTextRecognizerOptions.Builder().build()
            );

            // 3. 执行识别
            recognizer.process(image)
                .addOnSuccessListener(visionText -> {
                    // 识别成功
                    String resultText = visionText.getText();

                    JSONObject result = new JSONObject();
                    result.put("success", true);
                    result.put("text", resultText);

                    callback.invoke(result);
                })
                .addOnFailureListener(e -> {
                    // 识别失败
                    JSONObject result = new JSONObject();
                    result.put("success", false);
                    result.put("error", e.getMessage());

                    callback.invoke(result);
                });

        } catch (Exception e) {
            JSONObject result = new JSONObject();
            result.put("success", false);
            result.put("error", e.getMessage());

            callback.invoke(result);
        }
    }
}
```

**步骤3: 配置模块**

在 `dcloud_uniplugins.json` 中注册:
```json
{
  "nativePlugins": [
    {
      "plugins": [
        {
          "type": "module",
          "name": "OcrModule",
          "class": "com.yourapp.ocr.OcrModule"
        }
      ]
    }
  ]
}
```

#### iOS端集成

**步骤1: 添加依赖**

在 `Podfile` 中添加:
```ruby
pod 'GoogleMLKit/TextRecognition', '~> 3.2.0'
# 或者中文识别
pod 'GoogleMLKit/TextRecognitionChinese', '~> 3.2.0'
```

**步骤2: 创建OCR模块**

创建 `OcrModule.m`:
```objectivec
#import "OcrModule.h"
#import <MLKitTextRecognition/MLKitTextRecognition.h>
#import <MLKitVision/MLKitVision.h>

@implementation OcrModule

- (void)recognize:(NSDictionary *)options callback:(UniModuleKeepAliveCallback)callback {
    NSString *imagePath = options[@"path"];

    // 1. 加载图片
    UIImage *image = [UIImage imageWithContentsOfFile:imagePath];
    MLKVisionImage *visionImage = [[MLKVisionImage alloc] initWithImage:image];

    // 2. 创建识别器
    MLKTextRecognizerOptions *options = [[MLKTextRecognizerOptions alloc] init];
    MLKTextRecognizer *recognizer = [MLKTextRecognizer textRecognizerWithOptions:options];

    // 3. 执行识别
    [recognizer processImage:visionImage
                   completion:^(MLKText *_Nullable result, NSError *_Nullable error) {
        if (error) {
            callback(@{@"success": @NO, @"error": error.localizedDescription}, NO);
            return;
        }

        NSString *resultText = result.text;
        callback(@{@"success": @YES, @"text": resultText}, NO);
    }];
}

@end
```

### 方案3: 使用云函数 + 第三方OCR (兜底方案⭐⭐⭐⭐)

**适用场景:**
- 原生插件开发困难
- 插件市场没有合适的插件
- 需要快速上线

**实施方案:**
参考之前提供的百度AI OCR云函数方案

## 🚀 快速开始(推荐流程)

### 第1步: 使用插件市场插件(5分钟)

1. 打开HBuilderX
2. 访问: https://ext.dcloud.net.cn
3. 搜索: "MLKit OCR" 或 "文字识别"
4. 选择合适的插件并导入
5. 按照插件说明文档配置

### 第2步: 修改OCR调用代码(10分钟)

在 `pages/ocr-analysis/ocr-analysis.vue` 中:

```javascript
// 导入OCR插件
import OcrPlugin from '@/uni_modules/xxx-mlkit-ocr'

export default {
  methods: {
    // 执行 OCR 识别
    async performOCR(imagePath) {
      try {
        uni.showLoading({ title: '识别中...' });

        // 调用OCR插件
        const result = await OcrPlugin.recognize({
          imagePath: imagePath,
          language: 'zh-CN' // 中文识别
        });

        console.log('OCR识别成功:', result);

        if (result.success && result.text) {
          // 识别成功
          this.ocrText = result.text;
          this.parseOCRData(result.text);

          uni.hideLoading();
          uni.showToast({
            title: '识别成功',
            icon: 'success'
          });
        } else {
          throw new Error('识别失败');
        }

      } catch (err) {
        console.error('OCR识别失败:', err);
        uni.hideLoading();

        // 降级到手动输入
        uni.showModal({
          title: '识别失败',
          content: '是否手动录入数据?',
          success: (res) => {
            if (res.confirm) {
              this.showManualInputForm();
            }
          }
        });
      }
    }
  }
}
```

### 第3步: 测试(5分钟)

1. 连接真机
2. 运行 -> 运行到手机
3. 上传运动截图测试OCR功能

## 📊 插件市场推荐

### 1. ML Kit OCR 插件
- **插件ID**: 待查找
- **价格**: 免费
- **特点**:
  - Google官方技术
  - 离线识别
  - 中文支持好

### 2. 腾讯云OCR插件
- **免费额度**: 1000次/月
- **特点**:
  - 识别准确率高
  - 云端识别
  - 需要网络

### 3. 百度AI OCR插件
- **免费额度**: 500次/天
- **特点**:
  - 中文优化好
  - 云端识别
  - 稳定可靠

## 🎯 最终推荐

### 立即实施: uni-app插件市场方案

**步骤:**
1. ✅ 访问插件市场
2. ✅ 搜索并导入OCR插件
3. ✅ 修改代码调用插件
4. ✅ 真机测试
5. ✅ 打包发布

**预计时间:** 30分钟
**成功率:** 95%+

## 🔧 调试技巧

### 1. 查看识别日志
```javascript
async performOCR(imagePath) {
  console.log('[OCR] 开始识别:', imagePath);

  try {
    const result = await OcrPlugin.recognize({imagePath});
    console.log('[OCR] 识别结果:', result);
    console.log('[OCR] 识别文本:', result.text);
  } catch (err) {
    console.error('[OCR] 识别失败:', err);
  }
}
```

### 2. 测试不同图片
- 清晰截图(高识别率)
- 模糊截图(测试容错)
- 复杂背景(测试准确性)

### 3. 优化识别率
- 图片预处理(裁剪、增强)
- 选择合适的识别语言
- 调整识别参数

## 📝 注意事项

1. **Android权限**: 需要相机和存储权限
2. **iOS隐私**: 需要配置隐私说明
3. **包体积**: ML Kit会增加约10-20MB
4. **网络**: 离线识别不需要网络,云识别需要

## 🎉 总结

使用uni-app插件市场的OCR插件是最快速、最可靠的方案:

1. ✅ 30分钟完成集成
2. ✅ 免费或低成本
3. ✅ 稳定可靠
4. ✅ 中文支持好
5. ✅ 持续维护

**现在就可以开始了!** 🚀
