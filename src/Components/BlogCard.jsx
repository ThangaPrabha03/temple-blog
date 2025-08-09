import { Link } from "react-router-dom";

function BlogCard({ post }) {
    return (
        <div className="blog-card">
            <img src={post.image} alt={post.title} />
            <div className="blog-card-content">
                <h2>{post.title}</h2>
                <p>{post.summary}</p>
                <Link to={`/post/${post.id}`}>Read More</Link>
            </div>
        </div>
    );
}

export default BlogCard;