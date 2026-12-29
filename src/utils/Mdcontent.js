import fs from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'


const CONTENT_ROOT = path.resolve(
    process.cwd(),
    process.env.CONTENT_ROOT_IMG || 'content'
)

console.log('[log] cwd =', process.cwd())
console.log('[log] env CONTENT_ROOT_IMG=', CONTENT_ROOT)

const ARTICLE_TYPES = ['tech', 'essay']

const EXCLUDE_DIRS = new set(['profile_posts', '.git', 'node_modules'])

async function discoverArticleTypes() {
    const entries = await fs.readdir(CONTENT_ROOT, {withFileTypes: true})

    return entries
    .filter(e => e.isDirectory() && !EXCLUDE_DIRS.has(e.name))
    .map(e => e.name)
}

async function parseArticle(type, filePath) {
    const raw = fs.readFileSync(filePath, 'utf-8')
    const parsed = matter(raw)

    const slug = path.basename(filePath, '.md')

    const regexDate = raw.match(/date:\s*['"]?([\d-]+)['"]?/)
    const date = parsed.data.date || (regexDate? regexDate[1] : '未知日期')

    return {
        slug,
        type,
        title: parsed.data.title || slug,
        date,
        cover: parsed.data.cover || '',
        summary: parsed.content.replace(/\s+/g, '').slice(0, 80,),
        content: parsed.content
    }
}

export async function getAllArticles(type) {
    const types = type ? [type] : discoverArticleTypes
    const result =[]

    for (const t of types) {
        const dir = path.join(CONTENT_ROOT, t)
        try{
            await fs.access(dir)
        } catch {
            continue
        }
        const files = fs.readdirSync(dir).filter(f => f.endsWith('.md'))
        
        const articles = await Promise.all(
            files.map(file => parseArticle(t, path.join(dir, file)))
        )
    
        result.push(...articles)
    }

 return result.sort ((a, b) =>
    String(b.date).localeCompare(String(a.date)) 
  )
}

export async function getArticleBySlug(slug, type) {
    const types = type ? [type] : ARTICLE_TYPES

    for (const t of types) {
        const filePath = path.join(CONTENT_ROOT, t, `${slug}.md`)
        try{
            await fs.access(filePath)
            return await parseArticle(t, filePath)
        } catch {
     }
    }  

return null
}
