import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const contentDirectory = path.join(process.cwd(), 'content');

export interface ContentItem {
  frontmatter: Record<string, any>;
  html: string;
}

export interface TagInfo {
  fieldValue: string;
  totalCount: number;
}

async function markdownToHtml(markdown: string): Promise<string> {
  const result = await remark()
    .use(html, { sanitize: false })
    .process(markdown);
  // Add target="_blank" and rel attributes to external links
  return result.toString().replace(
    /<a href="(https?:\/\/[^"]+)">/g,
    '<a href="$1" target="_blank" rel="nofollow noopener noreferrer">',
  );
}

export async function parseMarkdownFile(filePath: string): Promise<ContentItem> {
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data: frontmatter, content } = matter(fileContents);
  // Convert Date objects to ISO strings for JSON serialization
  for (const key of Object.keys(frontmatter)) {
    if (frontmatter[key] instanceof Date) {
      frontmatter[key] = frontmatter[key].toISOString();
    }
  }
  const htmlContent = await markdownToHtml(content);
  return { frontmatter, html: htmlContent };
}

function getMarkdownFiles(dir: string): string[] {
  const fullDir = path.join(contentDirectory, dir);
  if (!fs.existsSync(fullDir)) return [];

  const entries = fs.readdirSync(fullDir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const entryPath = path.join(fullDir, entry.name);
    if (entry.isDirectory()) {
      const indexFile = path.join(entryPath, 'index.md');
      if (fs.existsSync(indexFile)) {
        files.push(indexFile);
      }
    } else if (entry.name.endsWith('.md')) {
      files.push(entryPath);
    }
  }

  return files;
}

export async function getContentByDirectory(
  subDir: string,
  sortField = 'date',
  sortOrder: 'asc' | 'desc' = 'desc',
): Promise<ContentItem[]> {
  const files = getMarkdownFiles(subDir);
  const items = await Promise.all(files.map(parseMarkdownFile));

  items.sort((a, b) => {
    const aVal = a.frontmatter[sortField] || '';
    const bVal = b.frontmatter[sortField] || '';
    if (sortOrder === 'asc') {
      return aVal > bVal ? 1 : -1;
    }
    return aVal < bVal ? 1 : -1;
  });

  return items;
}

export async function getPosts(): Promise<ContentItem[]> {
  const items = await getContentByDirectory('posts', 'date', 'desc');
  return items.filter(item => item.frontmatter.draft !== true);
}

export async function getPostBySlug(slug: string): Promise<ContentItem | null> {
  const posts = await getContentByDirectory('posts', 'date', 'desc');
  return posts.find(post => post.frontmatter.slug === slug) || null;
}

export async function getAllTags(): Promise<TagInfo[]> {
  const posts = await getPosts();
  const tagCounts: Record<string, number> = {};

  for (const post of posts) {
    const tags: string[] = post.frontmatter.tags || [];
    for (const tag of tags) {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    }
  }

  return Object.entries(tagCounts)
    .map(([fieldValue, totalCount]) => ({ fieldValue, totalCount }))
    .sort((a, b) => b.totalCount - a.totalCount);
}

export async function getPostsByTag(tag: string): Promise<ContentItem[]> {
  const posts = await getPosts();
  const kebabCase = require('lodash/kebabCase');
  return posts.filter(post => {
    const tags: string[] = post.frontmatter.tags || [];
    return tags.some(t => kebabCase(t) === tag);
  });
}
