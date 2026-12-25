// Optimized copies of the images that older posts name as `@blog-images/…` in their front matter.
// Read by the site (blogUtils.js) and by the build script that writes each post's share tags
// (scripts/create-route-pages.mjs), so keep it plain JavaScript that Node can import.
export const blogImageUrls = {
  'Cursor.png': '/media/blog-cursor.webp',
  'BANNER_V2.png': '/media/blog-banner-v2.webp',
  'BONEHEAD_BANNER.png': '/media/blog-bonehead-banner.webp',
  'APPLE-MAN-SAM-ART.png': '/media/blog-apple-man-sam-art.webp',
  'Official-banner.png': '/media/blog-official-banner.webp',
};

// A post's picture for link previews, as a path on boneheadlabs.org. Undefined when the post has
// none of its own, so the caller's default banner is used.
export function shareImage(image) {
  if (!image) return undefined;
  if (image.startsWith('@blog-images/')) return blogImageUrls[image.slice('@blog-images/'.length)];
  return image.startsWith('/') ? image : undefined;
}
