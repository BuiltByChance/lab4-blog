<template>
  <main class="container not-found">
    <p class="error-code">404</p>
    <h2>找不到这个页面</h2>
    <p>请检查链接，或回到首页查找文章。</p>
    <RouterLink class="primary" to="/">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 12H4m7-7-7 7 7 7" />
      </svg>
      返回首页
    </RouterLink>
  </main>
</template>
