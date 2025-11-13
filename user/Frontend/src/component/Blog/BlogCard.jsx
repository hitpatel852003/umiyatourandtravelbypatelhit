import React from 'react'
import './Blog.css'

function BlogCard({ image, title, description, link, tags }) {
  console.log('TAGS:', tags, 'TYPE:', typeof tags);
  return (
    <>
      <div>
        <div className="blog-card">
          <img src={image} alt={title} className="blog-image" />

          <div className="blog-tags">
            {Array.isArray(tags)
              ? tags.map((tag, i) => <span key={i}>{tag}</span>)
              : null}
          </div>

          <h3 className="blog-title">{title}</h3>
          <div className="underline"></div>
          <p className="blog-description">{description}</p>
          <a href={link} className="read-more-btn">Read More ➤</a>
        </div>
      </div>
    </>
  )
}

export default BlogCard
