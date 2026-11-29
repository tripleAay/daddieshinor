
import { cleanText } from "./decode-html";

interface RenderedField {
  rendered: string;
}

interface WordPressPost {
  id: number;
  title: RenderedField;
  excerpt?: RenderedField;
  content?: RenderedField;
}

export function normalizeWordPressPost<T extends WordPressPost>(
  post: T
): T {
  return {
    ...post,

    title: {
      ...post.title,
      rendered: cleanText(post.title.rendered),
    },
  };
}

export function normalizeWordPressPosts<T extends WordPressPost>(
  posts: T[]
): T[] {
  return posts.map(normalizeWordPressPost);
}