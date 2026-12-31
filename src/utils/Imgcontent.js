import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const CONTENT_ROOT_IMG = path.relative(
    process.cwd(),
    process.env.CONTENT_ROOT_IMG || 'Images'
)

console.log('[log] cwd=', process.cwd())
console.log('[log] CONTENT_ROOT_IMG= ', CONTENT_ROOT_IMG )

async function discoverImg (CONTENT_ROOT_IMG) {
    const entries = await fs.readdir(CONTENT_ROOT_IMG, {
        withFileTypes: true
    })

    return entries
    .filter(item => item.isDirectory())
    .map(item => item.name)
}

console.log()