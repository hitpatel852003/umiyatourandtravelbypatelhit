import React, { useEffect } from 'react';
import './Blog.css';
import Footer from '../Footer/Footer';
import BlogCard from './BlogCard';
import { useState } from 'react';
import { getblog } from '../../services/tourandtravelsservices'

// const slides = [
//   {
//     image:
//       "https://img.avianexperiences.com/assets/home-page/header/New%20Header%20Photos/Avian%20Experiences%2038.jpg?updatedAt=1732699575494",
//     title: "Experiences for Tourist Explorers",
//   },
//   {
//     image:
//       "https://img.avianexperiences.com/assets/home-page/header/New%20Header%20Photos/Avian%20Experiences%2017.jpg?updatedAt=1732699575212",
//     title: "Experiences for Tourist Explorers",
//   },
//   {
//     image: kerala,
//     title: "Explorers the kerala",
//   },
//   {
//     image: Goa,
//     title: "Explorers the goa",
//   },
//   {
//     image:
//       "https://img.avianexperiences.com/assets/home-page/header/New%20Header%20Photos/Avian%20Experiences%201.jpg?updatedAt=1732699571666",
//     title: "Experiences for Tourist Families",
//   },
//   {
//     image:
//       "https://img.avianexperiences.com/assets/home-page/header/New%20Header%20Photos/Avian%20Experiences%2026.jpg?updatedAt=1732699579966",
//     title: "Adventures for Group Explorers",
//   },
//   {
//     image:
//       "https://img.avianexperiences.com/assets/home-page/header/New%20Header%20Photos/Avian%20Experiences%204.jpg?updatedAt=1732699572711",
//     title: "Luxury Trips for Creators",
//   }
// ];

// card component 
// const blogData = [
//   {
//     image: kerala,
//     tags: ["Asia", "Bali", "East Bali", "Hiking"],
//     title: "Hiking Trunyan Hill: Bali’s Most Underrated Trail",
//     description: "Trunyan Hill is an underrated hike in Bali with amazing views of Mount Abang and the Batur caldera...",
//     link: "#"
//   },
//   {
//     image: Goa,
//     tags: ["Bucket List", "Chile", "Hiking", "Lakes"],
//     title: "Day Hike To Mirador Las Torres (By Bus Or Car)",
//     description: "One of the most iconic and amazing hikes in Chile is the Mirador Las Torres...",
//     link: "#"
//   },
//   {
//     image: kerala,
//     tags: ["Argentina", "Hiking", "Lakes", "Patagonia"],
//     title: "How To Visit Huemul Glacier From El Chalten, Patagonia",
//     description: "The Huemul glacier is a nice little hike near the town of El Chalten...",
//     link: "#"
//   }
// ];

function Blog() {
  const [blog, setblogs] = useState([]);

  useEffect(() => {
    const blogDataFetch = async () => {
      const data = await getblog();
      setblogs(data?.Blog || []);
    }
    blogDataFetch();
  }, [])


  return (
    <div>
      <div>
        <br />
        <div className="container">
          <div className="styled-title">
            <h2>Blog</h2>
            <p className="subtitle">Discover Handpicked Journeys to the Hottest Global Destinations</p>
            <div className="custom-underline"></div>
          </div>
        </div>
        {/* card start */}
        <section className="blog-section">
          {blog.map((blog, index) => (
            <BlogCard key={index} {...blog} />
          ))}
        </section>
        {/* card end */}
      </div>
    </div>

  )
}

export default Blog
