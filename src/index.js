import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { getAllArticles, getArticleBySlug } from './utils/content.js'

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/health', (req,res) => {
    res.json({ ok: true, message: '后端启动成功'})
})

app.get('/api/artcles', (req, res) => {
    const type = req.query.type
    const list = getAllArticles(type).map(({ content, ...rest }) => rest )
    res.json(list)
})


app.get('/api/artcles/:slug', (req, res) => {
    const article = getArticleBySlug(req.params.slug, res.query.type)

    if (!article) {
        return res.status(404).json({ message: "文章不存在" })
    }

  res.json(article)
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`API running at http://localhost:${PORT}`)
})