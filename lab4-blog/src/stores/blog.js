import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import initialPosts from '../data/posts.json'

export const useBlogStore = defineStore('blog', () => {
  const posts = ref(initialPosts)
  const likes = ref({})
  const comments = ref({})
  const views = ref({})

  const byId = computed(() =>
    Object.fromEntries(posts.value.map(post => [post.id, post]))
  )

  function like(id) {
    likes.value[id] = (likes.value[id] || 0) + 1
  }

  function recordView(id) {
    views.value[id] = (views.value[id] || 0) + 1
  }

  function mergePosts(remotePosts) {
    // 更新同 ID 的正文时保持原顺序，本地发布的文章仍在列表前面。
    const merged = new Map(posts.value.map(post => [post.id, post]))
    for (const post of remotePosts) merged.set(post.id, post)
    posts.value = [...merged.values()]
  }

  function addPost(draft) {
    posts.value.unshift({
      ...draft,
      id: crypto.randomUUID(),
      publishedAt: new Date().toISOString().slice(0, 10),
    })
  }

  function addComment(id, comment) {
    if (!comments.value[id]) comments.value[id] = []
    comments.value[id].push(comment)
  }

  return { posts, likes, comments, views, byId, like, recordView, mergePosts, addPost, addComment }
}, { persist: true })
