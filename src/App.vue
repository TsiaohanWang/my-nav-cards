<script setup>
import { ref } from 'vue';
import CardGrid from './components/CardGrid.vue';
import NavCard from './components/NavCard.vue';

/**
 * 一个简单、快速的字符串哈希函数 (djb2 算法)
 * 它将一个字符串转换为一个唯一的32位整数。
 * @param {string} str - 需要计算哈希的字符串
 * @returns {number} - 计算出的哈希值
 */
const hashCode = (str) => {
  let hash = 5381;
  let i = str.length;
  while (i) {
    hash = (hash * 33) ^ str.charCodeAt(--i);
  }
  // 确保返回一个正整数
  return hash >>> 0;
};

// 1. 这是我们的原始数据，完全没有任何 id 字段
const rawLinks = [
  {
    title: 'Vue.js Official',
    description: 'The official documentation for the Vue.js framework.',
    url: 'https://vuejs.org/',
  },
  {
    title: 'Vite',
    description: 'Next-generation frontend tooling. It\'s fast and lean.',
    url: 'https://vitejs.dev/',
  },
  {
    title: 'Pinia',
    description: 'The intuitive, type-safe state management for Vue.',
    url: 'https://pinia.vuejs.org/',
  },
  {
    title: 'GitHub',
    description: 'Where the world builds software. Host your code here.',
    url: 'https://github.com',
  },
  {
    title: 'Invalid Link (Test Fallback)',
    description: 'This link is intentionally broken to test the fallback icon.',
    url: 'https://thissitedoesnotexist.invalid/',
  },
  // 你可以添加一个重复的项来验证哈希值是否相同
  // {
  //   title: 'Vite',
  //   description: 'Next-generation frontend tooling. It\'s fast and lean.',
  //   url: 'https://vitejs.dev/',
  // },
];

// 2. 数据处理：
// 我们遍历原始数据，为每一项动态生成一个 _key 属性用于 v-for
// 这个过程只在组件初始化时执行一次，非常高效
const navLinks = ref(rawLinks.map(link => {
  // 将标题和描述拼接起来，确保哈希的唯一性来源更广
  const uniqueString = link.title + link.description;
  return {
    ...link, // 复制原始 link 对象的所有属性
    _key: hashCode(uniqueString), // 添加我们计算出的哈希 key
  };
}));
</script>

<template>
  <main>
    <header class="site-header">
      <h1>My Awesome Navigation Site</h1>
      <p>A collection of useful links and resources.</p>
    </header>
    <CardGrid>
      <!-- 
        3. 在模板中，我们现在使用预先计算好的 _key 作为唯一的 key
      -->
      <NavCard 
        v-for="link in navLinks" 
        :key="link._key" 
        :link="link" 
      />
    </CardGrid>
  </main>
</template>

<style>
/* 全局样式保持不变 */
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background-color: #f4f7f9;
  color: #333;
}

.site-header {
  text-align: center;
  padding: 40px 20px;
}

.site-header h1 {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.site-header p {
  font-size: 1.125rem;
  color: #555;
  margin-top: 0;
}
</style>