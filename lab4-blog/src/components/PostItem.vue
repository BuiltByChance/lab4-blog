<script setup>
defineProps({
  post: { type: Object, required: true },
  likes: { type: Number, required: true },
})
const emit = defineEmits(['like'])
</script>

<template>
  <article class="post-item">
    <time :datetime="post.publishedAt">
      <span>{{ post.publishedAt.slice(5).replace('-', '.') }}</span>
      {{ post.publishedAt.slice(0, 4) }}
    </time>
    <div class="post">
      <div class="heading">
        <h3>
          <RouterLink :to="{ name: 'post', params: { id: post.id } }">
            {{ post.title }}
          </RouterLink>
        </h3>
        <span class="category" :data-category="post.category">{{ post.category }}</span>
      </div>
      <p>{{ post.content }}</p>
    </div>
    <button
      type="button"
      class="like"
      :class="{ liked: likes > 0 }"
      :aria-label="`点赞 ${likes}，${post.title}`"
      @click="emit('like', post.id)"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21 3.8 12.8C-2.4 6.4 6.2-.8 12 5.4 17.8-.8 26.4 6.4 20.2 12.8Z" />
      </svg>
      点赞 {{ likes }}
    </button>
  </article>
</template>
