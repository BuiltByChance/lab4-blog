# SE3306 实验四 · Vue 3 博客

六项实验任务均已完成。项目将实验三的[七篇文章](lab4-blog/src/data/posts.json)迁移到 Vue 3，保留 ID、slug、标题、正文、分类和发布日期。首页通过 Axios 读取[静态 JSON 接口](lab4-blog/public/api/posts.json)，无需启动数据库。

[在线博客](https://builtbychance.github.io/lab4-blog/) · [GitHub 源码](https://github.com/BuiltByChance/lab4-blog) · [实验报告 PDF](实验四-实验报告.pdf) · [实验报告 Markdown](实验四-实验报告.md) · [十张截图](screenshots/) · [AI 使用声明](AI%20使用声明.md)

## 本地运行

在本目录打开 PowerShell，执行以下命令。

```powershell
cd lab4-blog
pnpm install --frozen-lockfile
pnpm dev
```

使用 Node.js 24 和 pnpm 11 验证。访问 [http://localhost:5173/](http://localhost:5173/)。在项目目录执行 `pnpm build` 后可用 `pnpm preview` 预览生产构建。

## 第一轮验收

| 任务 | 操作与结果 | 运行截图 |
| --- | --- | --- |
| 一 · 组件拆分 | [App.vue](lab4-blog/src/App.vue) 加载 [Home.vue](lab4-blog/src/views/Home.vue)，通过 `v-for` 渲染七个 [PostItem](lab4-blog/src/components/PostItem.vue)，按发布日期倒序排列。 | [七篇文章](screenshots/task1-component-list.png) |
| 二 · 标题搜索 | `v-model` 绑定输入内容，`computed` 按标题子串即时筛选。输入“学习”显示《RSC 学习笔记》和《这个学期的学习计划》。无结果时显示“暂无匹配文章”，清空后恢复七篇。 | [搜索结果](screenshots/task2-search.png) |
| 三 · 点赞持久化 | 子组件通过 `emit('like', post.id)` 上报文章 ID，[Pinia Store](lab4-blog/src/stores/blog.js) 按 ID 累加。前两篇分别点赞 3 次和 1 次，刷新后仍为 3 和 1，其余五篇均为 0。 | [刷新后计数](screenshots/task3-pinia-persist.png) |

[main.js](lab4-blog/src/main.js) 注册 `pinia-plugin-persistedstate`。Store 启用 `persist: true`，将文章、点赞、浏览量和评论保存到当前站点的 `localStorage`，键名为 `blog`。这些数据仅保留在当前浏览器中。搜索词只保存在首页组件内，刷新会清空。

## 第二轮验收

[路由配置](lab4-blog/src/router/index.js) 在开发时使用 `createWebHistory()`，生产构建使用 `createWebHashHistory()`。Vite 以相对路径加载资源，已在本地静态子目录验证 `#/posts/:id` 可直达和刷新。

| 任务 | 操作与结果 | 运行截图 |
| --- | --- | --- |
| 四 · 详情与统计 | 点击标题进入[文章详情](lab4-blog/src/views/PostDetail.vue)。用字符串查找原始 ID 和 UUID，`watch` 在进入或切换文章时计数。刷新《RSC 学习笔记》后浏览量从 1 增至 2，点赞仍为 1。 | [文章详情](screenshots/task4-detail.png) |
| 四 · 404 | 访问 `/posts/no-such-post`，守卫跳转至 `/404`。其他未知路径也显示[未找到页面](lab4-blog/src/views/NotFound.vue)，可以返回首页。 | [404 页面](screenshots/task4-not-found.png) |
| 五 · 发布 | [发布表单](lab4-blog/src/views/NewPost.vue) 会拦截空白标题或正文。提交《把博客迁到 Vue 3 的一点心得》后返回首页，文章数从 7 变为 8，新文章排在首位。 | [发布表单](screenshots/task5-publish.png) |
| 五 · 评论 | 昵称和评论内容去除首尾空白后均须非空。在新文章下发表评论，刷新后正文、点赞和评论均保留。 | [刷新后的评论](screenshots/task5-comment-persist.png) |

验收使用独立的浏览器环境。截图中的新增文章和评论属于测试数据，未写入初始七篇文章。新文章和评论的日期按 ISO 时间的 UTC 日期显示。

## 第三轮验收

[请求函数](lab4-blog/src/api/posts.js) 等待 800 毫秒后访问 `${import.meta.env.BASE_URL}api/posts.json`。[首页](lab4-blog/src/views/Home.vue) 通过 `v-if`、`v-else-if` 和 `v-else` 切换请求状态。

| 任务 | 操作与结果 | 运行截图 |
| --- | --- | --- |
| 六 · 加载中 | 刷新首页，列表区域先显示“正在载入……”。 | [载入提示](screenshots/task6-loading.png) |
| 六 · 请求成功 | 接口返回七篇文章。发布第八篇、点赞并评论后，返回首页并连续刷新两次，新文章仍在首位，所有 ID 唯一，互动数据保留。 | [文章列表](screenshots/task6-success.png) |
| 六 · 失败与重试 | 开发环境点击“模拟失败”，出现“载入失败，请稍后再试”。点击“重试”恢复列表。生产环境隐藏测试按钮，保留实际请求失败时的重试功能。 | [错误提示](screenshots/task6-error.png) |

`mergePosts()` 用文章 ID 建立 `Map`。同 ID 的接口数据更新原有条目，新 ID 追加到列表。合并时保留本地发布的文章和原有顺序，不改动点赞、评论及浏览量。

## GitHub Pages

`main` 分支保存项目源码、报告、声明和截图。`gh-pages` 分支根目录存放 `lab4-blog/dist/` 的构建产物和 `.nojekyll`。可直接访问[文章接口](https://builtbychance.github.io/lab4-blog/api/posts.json)或[示例详情页](https://builtbychance.github.io/lab4-blog/#/posts/1700000000003)。

[发布记录](https://github.com/BuiltByChance/lab4-blog/actions/runs/53038407777)显示部署成功。线上首页和接口均返回 HTTP 200。在独立浏览器中发布、点赞、评论并连续刷新两次后，文章顺序和互动数据保持一致。

## AI 辅助记录

Codex 协助导出并核对数据、编写 Vue 组件和样式、配置 Pinia，以及在 Edge 中运行验证并截图。文章文字沿用实验三原文。[页头插画](lab4-blog/src/assets/desk.webp) 使用内置 ImageGen 生成，项目以 WebP 格式保存。

<details>
<summary>查看插画生成提示词</summary>

为个人编程博客绘制一张横向 3:1 的独立插画，纯白背景，四周少许留白。清新的日系手绘杂志风，深墨绿细线勾勒，平涂与轻微纸张颗粒。画面从左至右依次是冒着热气的橙色马克杯、打开的深青绿色笔记本电脑（屏幕上是几行短小的彩色代码线）、趴在桌上睡觉的橘白猫、两本书和一盆小绿植。物件自然相叠，处在同一条浅色木质桌面线上，整体居中、饱满、完整可见，点缀几颗小星星。无可读文字、无标志、无边框、无水印、无房间背景。

</details>

组件实现、路由守卫、表单、数据请求、测试、报告整理和发布过程中的具体分工见 [AI 使用声明](AI%20使用声明.md)。
