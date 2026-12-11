import fm from 'front-matter';

// Serve optimized copies while preserving the historical markdown asset references.
const blogImageUrls = {
  'Cursor.png': '/media/blog-cursor.webp',
  'BANNER_V2.png': '/media/blog-banner-v2.webp',
  'BONEHEAD_BANNER.png': '/media/blog-bonehead-banner.webp',
  'APPLE-MAN-SAM-ART.png': '/media/blog-apple-man-sam-art.webp',
  'Official-banner.png': '/media/blog-official-banner.webp',
};

// Resolve a blog image path. Supports:
// - @blog-images/filename.png -> resolves via Vite to hashed asset URL
// - http(s)://... -> returned as-is
// - /path under public -> prefixed with BASE_URL for GitHub Pages
export function resolvePostImage(path) {
  if (!path) return undefined;
  if (/^https?:\/\//i.test(path)) return path;

  if (path.startsWith('@blog-images/')) {
    const fileName = path.slice('@blog-images/'.length);
    return blogImageUrls[fileName];
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  if (path.startsWith('/')) {
    // If already prefixed with base (e.g. /BoneheadLabsSite/...), don't prefix again
    if (path.startsWith(normalizedBase + '/')) return path;
    return normalizedBase + path;
  }

  return path;
}

// The posts as raw strings, keyed by path. The virtual module comes from vite.config.js and leaves
// out posts scheduled for a later date (scripts/blog-schedule.mjs).
import blogPosts from 'virtual:blog-posts';

export function getAllPosts() {
  try {
    const posts = Object.entries(blogPosts).map(([path, content]) => {
      const parsed = fm(content);
      const data = parsed.attributes || {};
      const markdown = parsed.body || '';
      const slug = extractSlugFromPath(path);

      return {
        slug,
        frontmatter: data,
        content: markdown,
        date: new Date(String(data?.date || extractDateFromSlug(slug)).trim() + 'T12:00:00')
      };
    });

    // Sort posts by date, newest first
    return posts.sort((a, b) => b.date - a.date);
  } catch (error) {
    console.error('Error loading blog posts:', error);
    return [];
  }
}

export function getPostBySlug(slug) {
  const posts = getAllPosts();
  return posts.find(post => post.slug === slug);
}

// Helper function to extract date from filename if not in frontmatter
function extractDateFromSlug(slug) {
  const dateMatch = slug.match(/^(\d{4}-\d{2}-\d{2})/);
  return dateMatch ? dateMatch[1] : new Date().toISOString().split('T')[0];
}

// Helper function to get recent posts for homepage or other components
export function getRecentPosts(limit = 3) {
  const posts = getAllPosts();
  return posts.slice(0, limit);
}

// Ensure slug extraction works regardless of Vite's returned path format
function extractSlugFromPath(path) {
  // Vite often returns keys like '/src/blog/posts/2024-01-01-post.md'
  // or relative './posts/2024-01-01-post.md'. We always take the basename without extension.
  const fileName = path.split('/').pop() || path;
  return fileName.replace(/\.md$/, '');
}
