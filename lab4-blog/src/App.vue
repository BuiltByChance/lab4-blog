<template>
  <header>
    <div class="container masthead" :class="{ compact: $route.path !== '/' }">
      <div>
        <h1><RouterLink to="/"><em>Chance</em> 的博客</RouterLink></h1>
        <p>记录技术探索与校园生活</p>
        <nav aria-label="主导航">
          <RouterLink to="/">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 10 12 3l9 7v10H15v-7H9v7H3Z" />
            </svg>
            首页
          </RouterLink>
          <RouterLink to="/new">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14 5l5 5M4 20l5-1L21 7l-4-4L5 15Z" />
            </svg>
            发布文章
          </RouterLink>
        </nav>
      </div>
      <img src="./assets/desk.webp" alt="" width="2172" height="724" />
    </div>
  </header>
  <RouterView />
</template>
