import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { getAllArticles } from './utils/content'

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/health', (req,res) => {
    res.json({ ok: true, message: '后端启动成功'})
})

app.get('/api/artcles', (req, res) => {
    const type = req.query.type
    const list = getAllArticles(type).map(({ content, ...rest}))
    
})


app.get('/api/artcles/:slug', (req, res) => {
    const { slug } = req.params
    if (slug === 'demo') {
        return res.json ({
            slug: 'demo',
            title: '示例文章',
            type: 'tech',
            date: '2026-12-16',
            content: '# HEllo Backend\n\n这里是从接口返回的正文'
        })
    }
    res.status(404).json({ message: '文章不存在' })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`API running at http://localhost:${PORT}`)
})