<template>
  <main class="page">
    <h1>H5 文本截断组件预览</h1>

    <section class="card">
      <div class="label">超出 3 行：显示省略号 + 查看更多 + 图标，不支持展开/收起</div>
      <ExpandableText
        :max-lines="3"
        text="这是一段用于演示 Vue3 + TS H5 文本组件的长文本。组件会在超过最大行数时自动裁剪文本，并在最后一行显示省略号、查看更多文案和 12px 图标；如果文本没有超出指定行数，则不会显示查看更多入口。该组件只负责截断展示，不包含点击展开和收起功能。"
      />
    </section>

    <section class="card">
      <div class="label">未超出 3 行：不显示查看更多</div>
      <ExpandableText :max-lines="3" text="短文本不会展示查看更多入口。" />
    </section>
  </main>
</template>

<script setup lang="ts">
import ExpandableText from './ExpandableText.vue';
</script>

<style scoped>
.page {
  min-height: 100vh;
  margin: 0;
  padding: 24px;
  background: #f7f8fa;
  box-sizing: border-box;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

h1 {
  margin: 0 0 16px;
  font-size: 18px;
  line-height: 24px;
}

.card {
  width: 280px;
  margin-bottom: 16px;
  padding: 12px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
}

.label {
  margin-bottom: 8px;
  color: #666;
  font-size: 13px;
  line-height: 18px;
}
</style>
