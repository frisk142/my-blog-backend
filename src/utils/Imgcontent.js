import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const CONTENT_ROOT_IMG = path.relative(
    process.cwd(),
    process.env.CONTENT_ROOT_IMG || 'Images'
)

console.log('[log] cwd=', process.cwd())
console.log('[log] CONTENT_ROOT_IMG= ', CONTENT_ROOT_IMG )

