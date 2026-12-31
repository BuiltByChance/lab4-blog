import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'
import { useBlogStore } from '../stores/blog'
import Home from '../views/Home.vue'
import PostDetail from '../views/PostDetail.vue'
import NewPost from '../views/NewPost.vue'
import NotFound from '../views/NotFound.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/posts/:id', name: 'post', component: PostDetail },
  { path: '/new', component: NewPost },
  { path: '/404', name: 'not-found', component: NotFound },
  { path: '/:pathMatch(.*)*', component: NotFound },
]

const router = createRouter({
  history: import.meta.env.PROD ? createWebHashHistory() : createWebHistory(),
  routes,
  scrollBehavior: (to, from, savedPosition) => savedPosition || { top: 0 },
})

router.beforeEach(to => {
  if (to.name === 'post' && !Object.hasOwn(useBlogStore().byId, String(to.params.id))) {
    return { name: 'not-found' }
  }
})

export default router
