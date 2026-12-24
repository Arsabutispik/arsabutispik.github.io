import { getAllPosts } from '@/lib/blog';
import BlogList from './BlogList';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Blog | İspik',
  description: "İspik's thoughts, tutorials, and journey in software engineering.",
  path: '/blog',
});

export default async function Blog() {
  const posts = getAllPosts();
  
  return <BlogList posts={posts} />;
}
