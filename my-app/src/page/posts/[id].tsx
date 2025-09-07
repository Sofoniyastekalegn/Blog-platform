import { GetServerSideProps } from 'next';
import Link from 'next/link';

type Post = {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  date: string;
  author_name: string;
  featured_media_url?: string;
};

type PostProps = {
  post: Post;
};

export default function PostDetail({ post }: PostProps) {
  return (
    <div className="max-w-2xl mx-auto py-8">
      <Link href="/" className="text-blue-600">&larr; Back to Home</Link>
      <h1 className="text-3xl font-bold mt-4 mb-2">{post.title.rendered}</h1>
      <div className="text-gray-500 mb-4">
        By {post.author_name} | {new Date(post.date).toLocaleDateString()}
      </div>
      {post.featured_media_url && (
        <img src={post.featured_media_url} alt="" className="mb-4 rounded" />
      )}
      <div
        className="prose"
        dangerouslySetInnerHTML={{ __html: post.content.rendered }}
      />
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async ({ params }) => {