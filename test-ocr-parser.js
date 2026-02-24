/**
 * OCR解析器测试脚本
 * 用于验证OCR解析功能是否正常工作
 */

const ocrParser = require('./utils/ocr-parser.js');

console.log('========================================');
console.log('🧪 OCR解析器功能测试');
console.log('========================================\n');

// 测试数据1: Apple Fitness格式
const appleFitnessOCR = `户外跑步
2026年2月24日
距离
5.22 公里
目标: 5.21公里
时间
35:45
平均配速
7'05"/公里
平均心率
162 次/分
平均步频
175 步/分
活动能量
292 千卡`;

console.log('📱 测试1: Apple Fitness格式');
console.log('输入OCR文本:');
console.log(appleFitnessOCR);
console.log('\n解析结果:');
const result1 = ocrParser.parseOCRText(appleFitnessOCR);
console.log(JSON.stringify(result1, null, 2));
console.log('\n✅ 验证:');
console.log(`- 距离: ${result1.distance === 5.22 ? '✅' : '❌'} (期望5.22, 实际${result1.distance})`);
console.log(`- 配速: ${result1.pace === "7'05\"" ? '✅' : '❌'} (期望7'05", 实际${result1.pace})`);
console.log(`- 心率: ${result1.avgHeartRate === 162 ? '✅' : '❌'} (期望162, 实际${result1.avgHeartRate})`);
console.log(`- 步频: ${result1.cadence === 175 ? '✅' : '❌'} (期望175, 实际${result1.cadence})`);

console.log('\n========================================\n');

// 测试数据2: Keep格式
const keepOCR = `Keep户外跑
日期: 2026/02/22
距离: 5.0km
用时: 32'15"
配速: 6'27"/km
平均心率: 152次/分
步频: 172步/分`;

console.log('📱 测试2: Keep格式');
console.log('输入OCR文本:');
console.log(keepOCR);
console.log('\n解析结果:');
const result2 = ocrParser.parseOCRText(keepOCR);
console.log(JSON.stringify(result2, null, 2));
console.log('\n✅ 验证:');
console.log(`- 距离: ${result2.distance === 5.0 ? '✅' : '❌'} (期望5.0, 实际${result2.distance})`);
console.log(`- 配速: ${result2.pace === "6'27\"" ? '✅' : '❌'} (期望6'27", 实际${result2.pace})`);
console.log(`- 心率: ${result2.avgHeartRate === 152 ? '✅' : '❌'} (期望152, 实际${result2.avgHeartRate})`);
console.log(`- 步频: ${result2.cadence === 172 ? '✅' : '❌'} (期望172, 实际${result2.cadence})`);

console.log('\n========================================\n');

// 测试数据3: 咕咚格式
const codoonOCR = `跑步训练
2026-02-23
距离: 6.5 公里
时长: 42:30
配速: 6'32"/公里
心率: 158 bpm
步频: 178 步/分
卡路里: 380 kcal`;

console.log('📱 测试3: 咕咚格式');
console.log('输入OCR文本:');
console.log(codoonOCR);
console.log('\n解析结果:');
const result3 = ocrParser.parseOCRText(codoonOCR);
console.log(JSON.stringify(result3, null, 2));
console.log('\n✅ 验证:');
console.log(`- 距离: ${result3.distance === 6.5 ? '✅' : '❌'} (期望6.5, 实际${result3.distance})`);
console.log(`- 配速: ${result3.pace === "6'32\"" ? '✅' : '❌'} (期望6'32", 实际${result3.pace})`);
console.log(`- 心率: ${result3.avgHeartRate === 158 ? '✅' : '❌'} (期望158, 实际${result3.avgHeartRate})`);
console.log(`- 步频: ${result3.cadence === 178 ? '✅' : '❌'} (期望178, 实际${result3.cadence})`);

console.log('\n========================================\n');

// 测试智能分析功能
console.log('🧠 测试4: 智能分析功能');
const mockData = {
  date: '2026-02-24',
  distance: 5.22,
  pace: "7'05\"",
  avgHeartRate: 145,
  cadence: 175
};

const mockProfile = {
  age: 35,
  restingHeartRate: 60
};

console.log('输入数据:');
console.log(JSON.stringify(mockData, null, 2));
console.log('\n用户资料:');
console.log(JSON.stringify(mockProfile, null, 2));

const analysis = ocrParser.analyzeSingleRun(mockData, mockProfile);
console.log('\n分析结果:');
console.log(JSON.stringify(analysis, null, 2));
console.log('\n✅ 验证:');
console.log(`- 训练等级: ${analysis.level ? '✅' : '❌'} (${analysis.level})`);
console.log(`- 心率区间: ${analysis.zone ? '✅' : '❌'} (${analysis.zone})`);
console.log(`- 有分析内容: ${(analysis.strengths.length + analysis.warnings.length + analysis.suggestions.length) > 0 ? '✅' : '❌'}`);

console.log('\n========================================\n');

// 测试配速转换
console.log('⏱️ 测试5: 配速转换功能');
const testPace = "7'05\"";
const seconds = ocrParser.paceToSeconds(testPace);
const backToPace = ocrParser.secondsToPace(seconds);

console.log(`配速 → 秒数: ${testPace} = ${seconds}秒`);
console.log(`秒数 → 配速: ${seconds}秒 = ${backToPace}`);
console.log(`双向转换: ${testPace === backToPace ? '✅' : '❌'}`);

console.log('\n========================================');
console.log('🎉 所有测试完成!');
console.log('========================================\n');

// 统计测试结果
const tests = [
  result1.distance === 5.22 && result1.pace === "7'05\"" && result1.avgHeartRate === 162,
  result2.distance === 5.0 && result2.pace === "6'27\"" && result2.avgHeartRate === 152,
  result3.distance === 6.5 && result3.pace === "6'32\"" && result3.avgHeartRate === 158,
  analysis.level && analysis.zone,
  testPace === backToPace
];

const passedTests = tests.filter(t => t).length;
const totalTests = tests.length;

console.log(`📊 测试结果: ${passedTests}/${totalTests} 通过`);
if (passedTests === totalTests) {
  console.log('✅ 所有测试通过! OCR解析功能正常工作!');
} else {
  console.log('❌ 部分测试失败,请检查代码!');
}

console.log('\n使用方法:');
console.log('node test-ocr-parser.js');
