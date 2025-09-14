import React from "react";
import "./PostCard.css";

function PostCard({ post }) {
  return (
    <div className="post-card">
      <h2 className="post-title">{post.title}</h2>
      <div
        className="post-selftext"
        dangerouslySetInnerHTML={{ __html: post.selftext_html }}
      ></div>
      <p className="post-score">
        <strong>Score:</strong> {post.score}
      </p>
      <a
        href={post.url}
        target="_blank"
        rel="noopener noreferrer"
        className="post-link"
      >
        Visit Post
      </a>
    </div>
  );
}

export default PostCard;
