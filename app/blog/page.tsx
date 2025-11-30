import Link from 'next/link';
import { blogPosts } from '../../data/blog';


export default function Blog({ searchParams }: { searchParams: { category?: string } }) {

    const category = searchParams.category;


    const filterblog = category
        ? blogPosts.filter(blog => blog.category.toLowerCase() === category.toLowerCase())
        : blogPosts;

    return (
        <main className="container mx-auto">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8 h-screen">
                <h1 className="text-3xl font-bold mb-8 text-soft-brown">Blog Posts</h1>

                {/* Category Filter */}
                <div className="mt-4 mb-6 flex justify-center space-x-4">
                    <Link href="/blog" className={`text-soft-brown ${!category ? 'font-bold' : ''}`}>All</Link>
                    <Link href="/blog?category=started" className={`text-soft-brown ${category === 'started' ? 'font-bold' : ''}`}>Started</Link>
                    <Link href="/blog?category=tips" className={`text-soft-brown ${category === 'tips' ? 'font-bold' : ''}`}>Tips</Link>
                </div>


                <div className="grid gap-6">
                    {filterblog.map((post, index) => (
                        <div key={post.id} className="border border-gray-200 p-4 rounded-lg">
                            <Link href={`/blog/${post.slug}`}>
                                <h2 className="text-xl font-semibold mb-2 text-soft-brown hover:underline">
                                    {post.title}
                                </h2>
                            </Link>
                            <p className="text-white text-sm font-semibold mb-2">{post.date}</p>
                            <p>{post.excerpt}</p>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
