import React from 'react';

// Using dummy data for demonstration
const posts = [
    {
        id: '1',
        title: 'Minimalism in Modern UI Design',
        excerpt: 'Exploring how removing the unnecessary helps users focus on what truly matters in digital interfaces. We look into whitespace, typography, and contrast.',
        category: 'Design',
        date: 'Oct 24, 2026',
    },
    {
        id: '2',
        title: 'The Power of Black and White',
        excerpt: 'A deep dive into why monochromatic color schemes continue to dominate premium brand identities and high-end portfolios.',
        category: 'Aesthetics',
        date: 'Oct 20, 2026',
    },
    {
        id: '3',
        title: 'Typography as the Primary Element',
        excerpt: 'When color is stripped away, typography takes center stage. Learn how to pair fonts and establish a clear hierarchy.',
        category: 'Typography',
        date: 'Oct 15, 2026',
    }
];

interface PostListProps {
    onSelectPost: (id: string) => void;
}

const PostList: React.FC<PostListProps> = ({ onSelectPost }) => {
    return (
        <div className="container fade-in">
            <h1 className="page-title">Journal</h1>
            <p className="page-subtitle">Thoughts, ideas, and explorations on design and technology.</p>

            <div className="post-grid">
                {posts.map((post) => (
                    <div key={post.id} className="post-card" onClick={() => onSelectPost(post.id)}>
                        <div className="post-image-placeholder"></div>
                        <div className="post-content">
                            <div className="post-meta">
                                <span className="post-category">{post.category}</span>
                                <span>{post.date}</span>
                            </div>
                            <h2 className="post-title">{post.title}</h2>
                            <p className="post-excerpt">{post.excerpt}</p>
                            <div className="post-read-more">
                                Read Article
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PostList;
