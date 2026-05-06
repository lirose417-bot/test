# H5 Expandable Text

一个基于 **Vue 3 + TypeScript** 的 H5 文本截断组件，兼容 Android 10 自带 Chrome/WebView 能力。组件支持输入文本、设置最大展示行数；文本超出最大行数时在最后一行显示“省略号 + 查看更多 + 12px 图标”，未超出时仅展示原文本，不展示“查看更多”。

> 当前版本仅做截断展示，不包含点击展开或收起功能。

## 预览

仓库根目录提供 `preview.html` 作为 Vite 预览入口：

```bash
npm run dev
```

启动后打开 Vite 输出地址中的 `/preview.html` 即可查看超出与未超出两种状态。

## 使用

```vue
<script setup lang="ts">
import ExpandableText from './src/ExpandableText.vue';
</script>

<template>
  <ExpandableText
    :max-lines="3"
    text="这里传入需要展示的文本内容"
  />
</template>
```

## Props

| Prop | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `text` | `string` | 空字符串 | 展示文本 |
| `maxLines` | `number \| string` | `3` | 最大展示行数 |
| `moreText` | `string` | `查看更多` | 溢出时展示在省略号后的文案 |
| `iconSrc` | `string` | 内置 12px SVG | 查看更多图标地址 |

## 样式规格

- 文本字号：`14px`
- 行高：`18px`
- `查看更多` 字号：`12px`
- 查看更多图标：`12px × 12px`
- 省略号与 `查看更多` 间距：`8px`
- 省略号与正文同色，并基于正文 baseline 底部对齐；`查看更多` 与图标在 18px 行高中居中对齐
- 查看更多颜色可通过 CSS 变量 `--expandable-text-action-color` 覆盖

## 实现说明

组件通过隐藏测量节点计算真实文本高度，并用二分查找截断文本，确保“...查看更多 + 图标”也被计算在最大行数内。这样避免只依赖 `-webkit-line-clamp` 时无法把自定义查看更多入口稳定放入最后一行的问题。
