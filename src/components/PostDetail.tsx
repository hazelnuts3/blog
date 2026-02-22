import React from 'react';

interface PostDetailProps {
    id: string;
    onBack: () => void;
}

// In a real app, this would fetch data based on ID
const postData = {
    title: 'Minimalism in Modern UI Design',
    category: 'Design',
    date: 'Oct 24, 2026',
    author: 'H. Myeong',
    content: `
    <p>Minimalism is not about a lack of content, but rather the perfect balance of elements. When we strip away the superfluous, we are left with the essence of communication.</p>
    
    <h2>The Role of Whitespace</h2>
    <p>Whitespace, or negative space, is the active ingredient in minimalist design. It provides breathing room, defines relationships between elements, and directs the user's focus precisely where it needs to be.</p>
    
    <blockquote>
      "Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away." — Antoine de Saint-Exupéry
    </blockquote>
    
    <h2>Typographic Hierarchy</h2>
    <p>In a black and white environment, typography does the heavy lifting. The contrast in weight, scale, and tracking becomes the primary means of establishing structure and guiding the reading experience.</p>
    <p>By relying exclusively on robust typographic scales and a stark palette, we create an experience that feels simultaneously timeless and cutting-edge.</p>
  `
};

const PostDetail: React.FC<PostDetailProps> = ({ onBack }) => {
    return (
        <div className="container fade-in">
            <button className="back-button" onClick={onBack}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                Back to Journal
            </button>

            <div className="post-detail-header">
                <div className="post-detail-meta">
                    <span className="post-category">{postData.category}</span>
                    <span>{postData.date}</span>
                    <span>•</span>
                    <span>By {postData.author}</span>
                </div>
                <h1 className="post-detail-title">{postData.title}</h1>
            </div>

            <div className="post-detail-image"></div>

            <div
                className="post-detail-content"
                dangerouslySetInnerHTML={{ __html: postData.content }}
            />
        </div>
    );
};

export default PostDetail;
