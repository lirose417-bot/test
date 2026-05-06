<template>
  <div ref="contentRef" class="expandable-text">
    <template v-if="isOverflow">{{ truncatedText }}</template>
    <template v-else>{{ normalizedText }}</template>
    <span v-if="isOverflow" class="expandable-text__more" aria-hidden="true">
      <span class="expandable-text__ellipsis">…</span>
      <span class="expandable-text__action">
        <span class="expandable-text__more-label">{{ props.moreText }}</span>
        <img class="expandable-text__icon" :src="resolvedIconSrc" alt="" width="12" height="12" />
      </span>
    </span>
  </div>

  <div ref="measureRef" class="expandable-text expandable-text--measure" aria-hidden="true"></div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import {
  DEFAULTS,
  ICON_SIZE,
  LINE_HEIGHT,
  createDefaultIcon,
  findBestFitText,
  toPositiveInteger
} from './expandableText';

interface Props {
  text?: string;
  maxLines?: number | string;
  moreText?: string;
  iconSrc?: string;
}

const props = withDefaults(defineProps<Props>(), {
  text: DEFAULTS.text,
  maxLines: DEFAULTS.maxLines,
  moreText: DEFAULTS.moreText,
  iconSrc: DEFAULTS.iconSrc
});

const contentRef = ref<HTMLDivElement | null>(null);
const measureRef = ref<HTMLDivElement | null>(null);
const isOverflow = ref(false);
const truncatedText = ref('');
let resizeObserver: ResizeObserver | null = null;
let resizeTimer = 0;

const normalizedText = computed(() => props.text || DEFAULTS.text);
const normalizedMaxLines = computed(() => toPositiveInteger(props.maxLines, DEFAULTS.maxLines));
const resolvedIconSrc = computed(() => props.iconSrc || createDefaultIcon());

function createMoreNode(): HTMLSpanElement {
  const more = document.createElement('span');
  more.className = 'expandable-text__more';
  more.setAttribute('aria-hidden', 'true');

  const ellipsis = document.createElement('span');
  ellipsis.className = 'expandable-text__ellipsis';
  ellipsis.textContent = '…';
  more.appendChild(ellipsis);

  const action = document.createElement('span');
  action.className = 'expandable-text__action';

  const moreLabel = document.createElement('span');
  moreLabel.className = 'expandable-text__more-label';
  moreLabel.textContent = props.moreText;
  action.appendChild(moreLabel);

  const icon = document.createElement('img');
  icon.className = 'expandable-text__icon';
  icon.src = resolvedIconSrc.value;
  icon.alt = '';
  icon.width = ICON_SIZE;
  icon.height = ICON_SIZE;
  action.appendChild(icon);

  more.appendChild(action);

  return more;
}

function renderMeasureText(text: string, withMore = false): void {
  const measure = measureRef.value;
  if (!measure) {
    return;
  }

  measure.innerHTML = '';
  measure.appendChild(document.createTextNode(text));

  if (withMore) {
    measure.appendChild(createMoreNode());
  }
}

function updateLayout(): void {
  const content = contentRef.value;
  const measure = measureRef.value;

  if (!content || !measure) {
    return;
  }

  const width = content.getBoundingClientRect().width;
  if (!width) {
    isOverflow.value = false;
    truncatedText.value = normalizedText.value;
    return;
  }

  const maxHeight = normalizedMaxLines.value * LINE_HEIGHT;
  measure.style.width = `${width}px`;
  renderMeasureText(normalizedText.value);

  if (measure.scrollHeight <= maxHeight + 1) {
    isOverflow.value = false;
    truncatedText.value = normalizedText.value;
    return;
  }

  truncatedText.value = findBestFitText(normalizedText.value, (candidate) => {
    renderMeasureText(candidate, true);
    return measure.scrollHeight <= maxHeight + 1;
  });
  isOverflow.value = true;
}

function scheduleUpdate(): void {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => {
    void nextTick(updateLayout);
  }, 80);
}

watch(
  () => [props.text, props.maxLines, props.moreText, props.iconSrc],
  () => {
    void nextTick(updateLayout);
  }
);

onMounted(() => {
  void nextTick(updateLayout);
  window.addEventListener('resize', scheduleUpdate);

  if ('ResizeObserver' in window && contentRef.value) {
    resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(contentRef.value);
  }
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', scheduleUpdate);
  window.clearTimeout(resizeTimer);
  resizeObserver?.disconnect();
});
</script>

<style>
.expandable-text {
  color: inherit;
  font-size: 14px;
  line-height: 18px;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.expandable-text__more {
  display: inline;
  line-height: 18px;
  vertical-align: baseline;
  white-space: nowrap;
}

.expandable-text__ellipsis {
  color: inherit;
  display: inline-block;
  font-size: 14px;
  line-height: 18px;
  margin-right: 8px;
  vertical-align: baseline;
}

.expandable-text__action {
  display: inline-flex;
  align-items: center;
  height: 18px;
  line-height: 18px;
  vertical-align: baseline;
}

.expandable-text__more-label {
  color: var(--expandable-text-action-color, #1677ff);
  font-size: 12px;
  line-height: 18px;
}

.expandable-text__icon {
  display: inline-block;
  flex: 0 0 auto;
  width: 12px;
  height: 12px;
  margin-left: 2px;
  object-fit: contain;
  vertical-align: -1px;
}

.expandable-text--measure {
  position: fixed;
  top: -9999px;
  left: -9999px;
  z-index: -1;
  visibility: hidden;
  pointer-events: none;
}
</style>
