<script setup>
import { ref, computed } from 'vue';
import fallbackIcon from '@/assets/fallback-icon.svg';

const props = defineProps({
  link: {
    type: Object,
    required: true,
  },
});

const showFallback = ref(false);

const faviconUrl = computed(() => {
  try {
    // 现在我们请求自己的本地 API 端点
    // 我们需要对 URL 进行编码，以防它包含特殊字符
    return `/api/favicon?url=${encodeURIComponent(props.link.url)}`;
  } catch (error) {
    showFallback.value = true;
    return '';
  }
});

// 我们的后端在找不到图标时会返回 404，这会可靠地触发 @error
function handleImageError() {
  showFallback.value = true;
}
</script>

<template>
  <a :href="link.url" target="_blank" rel="noopener noreferrer" class="nav-card">
    <div class="card-content">
      <div class="card-icon">
        <img
          v-if="!showFallback"
          :src="faviconUrl"
          @error="handleImageError"
          alt="Website Favicon"
        />
        <img
          v-else
          :src="fallbackIcon"
          alt="Fallback Icon"
          class="fallback-icon"
        />
      </div>
      <h3 class="card-title">{{ link.title }}</h3>
      <p class="card-description">{{ link.description }}</p>
    </div>
  </a>
</template>

<style scoped>
.nav-card {
  background-color: #ffffff;
  border-radius: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  color: #333;
  display: block;
  overflow: hidden;
  text-decoration: none;
  border: 2px solid transparent;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.nav-card:hover {
  border-color: #42b883;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.card-content {
  padding: 20px;
  text-align: center;
}

.card-icon {
  height: 40px;
  width: 40px;
  margin: 0 auto 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.card-icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  image-rendering: -webkit-optimize-contrast;
  image-rendering: crisp-edges;
}

.fallback-icon {
  filter: grayscale(70%);
  opacity: 0.8;
}

.card-title {
  font-size: 1.15rem;
  font-weight: 600;
  margin: 0 0 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-description {
  color: #666;
  font-size: 0.95rem;
  line-height: 1.5;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>