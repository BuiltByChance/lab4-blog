<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useBlogStore } from '../stores/blog'

const route = useRoute()
const blog = useBlogStore()
const post = computed(() => blog.byId[String(route.params.id)])
const comments = computed(() => blog.comments[post.value.id] || [])
const nickname = ref('')
const content = ref('')
const error = ref('')

// 首次进入和切换文章时各计一次，点赞或评论不会增加浏览量。
watch(() => post.value?.id, id => {
  if (id) blog.recordView(id)
  content.value = ''
  error.value = ''
}, { immediate: true })

function submitComment() {
  if (!nickname.value.trim() || !content.value.trim()) {
    error.value = !nickname.value.trim() ? '请输入昵称' : '请输入评论内容'
    return
  }

  blog.addComment(post.value.id, {
    id: crypto.randomUUID(),
    nickname: nickname.value.trim(),
    content: content.value.trim(),
    createdAt: new Date().toISOString(),
  })
  content.value = ''
  error.value = ''
}
</script>

<template>
  <main v-if="post" class="container page">
    <article class="detail">
      <div class="heading">
        <h2>{{ post.title }}</h2>
        <span class="category" :data-category="post.category">{{ post.category }}</span>
      </div>
      <div class="meta">
        <time :datetime="post.publishedAt">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M7 3v4M17 3v4M3 10h18" />
          </svg>
          {{ post.publishedAt }}
        </time>
        <span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M2 12Q12-4 22 12 12 28 2 12Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          浏览 <span data-testid="views">{{ blog.views[post.id] || 0 }}</span>
        </span>
        <button type="button" class="like" :class="{ liked: blog.likes[post.id] }"
          @click="blog.like(post.id)">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 21 3.8 12.8C-2.4 6.4 6.2-.8 12 5.4 17.8-.8 26.4 6.4 20.2 12.8Z" />
          </svg>
          点赞 {{ blog.likes[post.id] || 0 }}
        </button>
      </div>
      <p class="body-text">{{ post.content }}</p>
    </article>

    <section class="discussion" aria-labelledby="comments">
      <h3 id="comments">评论 <span class="count">{{ comments.length }}</span></h3>
      <ul v-if="comments.length" class="comments">
        <li v-for="comment in comments" :key="comment.id">
          <span class="avatar" aria-hidden="true">{{ Array.from(comment.nickname)[0] }}</span>
          <div>
            <strong>{{ comment.nickname }}</strong>
            <time :datetime="comment.createdAt">{{ comment.createdAt.slice(0, 10) }}</time>
            <p class="body-text">{{ comment.content }}</p>
          </div>
        </li>
      </ul>
      <form class="comment-form" novalidate @submit.prevent="submitComment" @input="error = ''">
        <label for="nickname">昵称</label>
        <input id="nickname" v-model="nickname" placeholder="你的昵称" autocomplete="nickname" required />
        <label for="comment">评论内容</label>
        <textarea id="comment" v-model="content" rows="3" placeholder="写下你的想法…" required></textarea>
        <div class="actions">
          <p v-if="error" role="alert">{{ error }}</p>
          <button type="submit" class="primary">发表评论</button>
        </div>
      </form>
    </section>
  </main>
</template>
