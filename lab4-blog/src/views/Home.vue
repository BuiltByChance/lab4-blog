<script setup>
import { computed, onMounted, ref } from 'vue'
import { getPosts } from '../api/posts'
import PostItem from '../components/PostItem.vue'
import { useBlogStore } from '../stores/blog'

const blog = useBlogStore()
const keyword = ref('')
const loading = ref(false)
const error = ref('')
const isDev = import.meta.env.DEV

async function loadPosts(fail = false) {
  loading.value = true
  error.value = ''

  try {
    const posts = await getPosts(fail)
    blog.mergePosts(posts)
  } catch {
    error.value = '载入失败，请稍后再试'
  } finally {
    loading.value = false
  }
}

onMounted(() => loadPosts())

const filtered = computed(() =>
  blog.posts.filter(post => post.title.includes(keyword.value))
)
</script>

<template>
  <main class="container">
    <div class="toolbar">
      <h2 aria-live="polite">
        {{ keyword ? '搜索结果' : '全部文章' }}
        <span v-if="!loading && !error" class="count">{{ filtered.length }}</span>
      </h2>
      <button v-if="isDev && !loading && !error" class="simulate" @click="loadPosts(true)">
        模拟失败
      </button>
      <label class="search">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="7.5" />
          <path d="m16 16 5 5" />
        </svg>
        <input v-model="keyword" type="search" placeholder="搜索文章" aria-label="搜索文章" />
      </label>
    </div>

    <p v-if="loading" class="load-state" role="status">
      <span class="spinner" aria-hidden="true"></span>
      正在载入……
    </p>
    <div v-else-if="error" class="load-state" role="alert">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v6m0 3v.1" />
      </svg>
      <p>{{ error }}</p>
      <button class="primary" @click="loadPosts()">重试</button>
    </div>
    <div v-else>
      <p v-if="filtered.length === 0" class="empty" role="status">暂无匹配文章</p>
      <PostItem
        v-for="post in filtered"
        :key="post.id"
        :post="post"
        :likes="blog.likes[post.id] || 0"
        @like="blog.like"
      />
    </div>
  </main>
</template>
