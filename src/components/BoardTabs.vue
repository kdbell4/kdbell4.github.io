<script setup>
import { ref } from 'vue';

const props = defineProps({
  views: { type: Object, required: true },
});
const views = Object.entries(props.views).map(([name, view]) => ({ name, ...view }));
const selected = ref(0);

function onKeydown(event, index) {
  const delta = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
  if (!delta) return;
  event.preventDefault();
  selected.value = (index + delta + views.length) % views.length;
  event.currentTarget.parentElement.children[selected.value].focus();
}
</script>

<template>
  <div class="board-tabs">
    <div class="tabs" role="tablist" aria-label="Board views">
      <button v-for="(view, index) in views" :key="view.label" type="button" role="tab"
        :id="`tab-${index}`" :aria-selected="selected === index" :aria-controls="'board-panel'"
        :tabindex="selected === index ? 0 : -1" @click="selected = index" @keydown="onKeydown($event, index)">
        {{ view.label }}
      </button>
    </div>
    <div id="board-panel" class="board" role="tabpanel" :aria-labelledby="`tab-${selected}`">
      <slot :name="views[selected].name" />
    </div>
    <p class="caption"><a :href="views[selected].src">Open full-size {{ views[selected].label.toLowerCase() }} image</a></p>
  </div>
</template>

<style scoped>
.board-tabs { display: grid; gap: 10px; min-width: 0; }
.caption { margin-top: 0; }
</style>
