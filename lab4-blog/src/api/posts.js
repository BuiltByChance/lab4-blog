import axios from 'axios'

export async function getPosts(fail = false) {
  await new Promise(resolve => setTimeout(resolve, 800))
  if (fail) throw new Error('模拟请求失败')

  const { data } = await axios.get(`${import.meta.env.BASE_URL}api/posts.json`)
  if (!Array.isArray(data)) throw new Error('文章列表格式错误')
  return data
}
