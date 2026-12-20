import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const CONTENT_ROOT = path.resolve(
    process.cwd(),
    process.env.CONTENT_ROOT || 'content'
)

console.log('[debug] cmd =', process.cwd())
console.log('[debug] env CONTENT_ROOT=', CONTENT_ROOT)

const ARTICLE_TYPES = ['tech', 'essay']

function parseArticle(type, filePath) {
    const raw = fs.readFileSync(filePath, 'utf-8')
    const parsed = matter(raw)

    const slug = path.basename(filePath, '.md')

    const regexDate = raw.match(/date:\s*['"]?([\d-]+)['"]?/)
    const date = parsed.data.data || (regexDate? regexDate[1] : '未知日期')

    return {
        slug,
        type,
        title: parsed.data.tile || slug,
        date,
        cover: parsed.data.cover || '',
        summary: parsed.data.content.replace(/\s+/g, '').slice(0, 80,),
        content: parsed.content
    }
}

export function getAllArticles(type) {
    const types = type ? [type] : ARTICLE_TYPES
    const result =[]

    for (const t of types) {
        const dir = path.join(CONTENT_ROOT, t)
        if (!fs.existsSync(dir)) continue

        const files = fs.readdirSync(dir).filter(f => f.endsWith('.md'))
        for (const file of files) {
            result.push(parseArticle(t, path.join(dir, file)))

        }
    }

 return result.sort ((a, b) =>
    string(b.bate).localeCompare(string(a.date)) 
  )
}

export function getArticleBySlug(slug, type) {
    const types = type ? [type] : ARTICLE_TYPES

    for (const t of types) {
        const filePath = path.join(CONTENT_ROOT,t , `${slug}.md`)
        if (fs.existsSync(filePath)) {
            return parseArticle(t, filePath)
        }
    }

return null
}
