# Fieldcharts for Obsidian

将 Markdown 中的 chart 代码块渲染成交互图表。写一次，可由 [Quartz Fieldcharts](https://github.com/KinnariyaMamaTanha/quartz-fieldcharts) 原样发布。

## 安装

将本仓库的 main.js 和 manifest.json 一起放入笔记库的 `.obsidian/plugins/fieldcharts/`，在 Obsidian 第三方插件设置中启用 Fieldcharts。通过命令面板运行 **Fieldcharts: Preview example chart** 可检查渲染。已经有其他插件使用 chart 代码块时，请避免重复注册。

## 在 Markdown 中绘图

在 Obsidian 阅读视图或实时预览中使用以下代码块。Quartz 会呈现同一张图。示例数据仅用于演示。

```chart
type: line
title: Training loss
x: Step
y: Loss
series:
  - name: A
    data: [1, 0.75, 0.58, 0.46]
  - name: B
    data: [1, 0.67, 0.44, 0.32]
```

```chart
type: scatter
title: 吞吐量
x: batch
y: tokens/s
data: [[1, 80], [2, 136], [4, 203], [8, 246]]
```

```chart
type: bar
title: 评测结果
y: Score
data: [[Base, 61], [SFT, 72], [RL, 79]]
```

图例按钮控制系列显示，滚轮缩放横轴，拖动平移，悬停读取各系列在最近横坐标处的数值。点击「重置视图」恢复初始范围。

数据可用数字列表、二元组列表，或对象列表。数字列表从 0 开始编号。对象列表用 x 和 y 指定字段名。类别横轴建议各组按相同顺序提供标签。数据直接写在 YAML 或 JSON 中，无需远程脚本，不支持执行笔记中的 JavaScript。

## 开发

使用 Node 22 和 npm。在仓库根目录运行 `npm ci`、`npm test`、`npm run build`。两端的 chart.js 保持相同，使用按模块打包的 D3，数据绘制到 Canvas，坐标轴通过 SVG 渲染。图表使用 Shadow DOM 隔离主题样式，随容器宽度变化。第三方依赖许可见 THIRD_PARTY_NOTICES.txt。
