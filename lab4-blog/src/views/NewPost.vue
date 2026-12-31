<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useBlogStore } from '../stores/blog'

const router = useRouter()
const blog = useBlogStore()
const title = ref('')
const category = ref('技术')
const content = ref('')
const error = ref('')

function submit() {
  if (!title.value.trim() || !content.value.trim()) {
    error.value = !title.value.trim() ? '请输入文章标题' : '请输入文章正文'
    return
  }

  blog.addPost({
    title: title.value.trim(),
    category: category.value,
    content: content.value.trim(),
  })
  router.push('/')
}
</script>

<template>
  <main class="container page">
    <h2>发布文章</h2>
    <form class="editor" novalidate @submit.prevent="submit" @input="error = ''">
      <div>
        <label for="title">标题</label>
        <input id="title" v-model="title" placeholder="输入文章标题" required />
      </div>
      <div>
        <label for="category">分类</label>
        <select id="category" v-model="category">
          <option>技术</option>
          <option>随笔</option>
          <option>生活</option>
        </select>
      </div>
      <div class="full">
        <label for="content">正文</label>
        <textarea id="content" v-model="content" rows="9" placeholder="写下你的文章…" required></textarea>
      </div>
      <div class="actions full">
        <p v-if="error" role="alert">{{ error }}</p>
        <p v-else>文章保存在当前浏览器中</p>
        <RouterLink to="/">取消</RouterLink>
        <button type="submit" class="primary">发布文章</button>
      </div>
    </form>
  </main>
</template>
