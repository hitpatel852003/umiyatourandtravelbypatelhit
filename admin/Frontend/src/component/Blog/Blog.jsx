import React, { useEffect, useState } from 'react';
import './Blog.css';
import { getblog, postblog, deleteblog, updateblog } from '../../service/blogservice';

function Blog() {
  // get the data
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    getBlogData();
  }, []);

  const getBlogData = async () => {
    try {
      const data = await getblog() || [];
      setBlogs(data);
    } catch (error) {
      console.log("Failed to fetch blogs", error);
      setBlogs([]);
    }
  };

  // post the data
  const [title, setTitle] = useState('');
  const [tags, setTag] = useState('');
  const [description, setDescription] = useState('');
  const [link, setLink] = useState('');
  const [image, setImage] = useState('');
  const [editId, setEditId] = useState(null);
  const [editMode, setEditMode] = useState(false);

  const handelsubmit = async (e) => {
    e.preventDefault();
    const paylod = { image, tags, title, description, link };

    try {
      if (editMode && editId) {
        await updateblog(editId, paylod)
      } else {
        await postblog(paylod);
        alert("Blog data added");
      }

      getBlogData();
      setTitle('');
      setTag('');
      setDescription('');
      setLink('');
      setImage('');
      setEditId(null);
      setEditMode(false);

    } catch (error) {
      console.log("data is not updated", error);
    }
  };

  // delete the data
  const handeldelete = async (id) => {
    await deleteblog(id);
    setBlogs((prev) => prev.filter((item) => item._id !== id));
  };

  return (
    <div>
      <div className="styled-title">
        <h2>Blog Form</h2>
        <div className="custom-underline"></div>
      </div>

      <form onSubmit={handelsubmit}>
        <div className='container'>
          <div className='box'>
            <label className='title'>Title</label>
            <input type="text" className='input' value={title} onChange={(e) => setTitle(e.target.value)} />

            <label className='title'>Tag</label>
            <input type="text" className='input' value={tags} onChange={(e) => setTag(e.target.value)} />

            <label className='title'>Description</label>
            <input type="text" className='input' value={description} onChange={(e) => setDescription(e.target.value)} />

            <label className='title'>Link</label>
            <input type="text" className='input' value={link} onChange={(e) => setLink(e.target.value)} />

            <label className='title'>Choose the image</label>
            <input type="text" className='input' value={image} onChange={(e) => setImage(e.target.value)} />

            <input type="submit" className='submit' value={editId ? "Update" : "Add"} />
          </div>
        </div>
      </form>

      <div className="styled-title">
        <h2>Blog Data</h2>
        <div className="custom-underline"></div>
      </div>

      <section className="blog-section">
        {blogs.map((blog, index) => (
          <div className="blog-card" key={blog._id}>
            <img src={blog.image} alt={blog.title} className="blog-image" />

            <div className="blog-tags">
              {(typeof blog.tags === "string"
                ? blog.tags.split(',')
                : blog.tags || []).map((tag, i) => (
                  <span key={i}>{tag.trim()}</span>
                ))}
            </div>

            <h3 className="blog-title">{blog.title}</h3>
            <div className="underline"></div>
            <p className="blog-description">{blog.description}</p>
            <a
              href={blog.link}
              className="read-more-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read More ➤
            </a>
            <button
              type="button"
              style={{
                backgroundColor: 'blue',
                color: 'white',
                padding: '8px 16px',
                border: 'none',
                borderRadius: '4px',
                fontSize: '16px',
                cursor: 'pointer'
              }}
              onClick={() => {
                setTitle(blog.title);
                setTag(blog.tags);
                setDescription(blog.description);
                setLink(blog.link);
                setImage(blog.image);
                setEditId(blog._id);
                setEditMode(true);
              }}
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => handeldelete(blog._id)}
              style={{
                backgroundColor: '#dc3545',
                color: 'white',
                padding: '8px 16px',
                border: 'none',
                borderRadius: '4px',
                fontSize: '16px',
                cursor: 'pointer'
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Blog;

