import React, { useRef, useState, useEffect } from 'react';
import './PackageCard.css';
import { Link, useParams } from 'react-router-dom';
import { getpackagecard } from '../../services/tourandtravelsservices';

function PackageCard() {
  const { slug } = useParams();
  const [packages, setPackages] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await getpackagecard(slug);
        setPackages(response.packages);
      } catch (err) {
        console.log(err);
        setError(err.message || 'Something went wrong');
      }
    };
    if (slug) fetchPackages();
  }, [slug]);

  if (error) return <div>Error: {error}</div>;

  return (
    <div className="container">
      <div style={{ padding: '30px' }}>
        <div className="styled-title">
          <h2>{slug} Packages</h2>
          <div className="custom-underline"></div>
        </div>
        <br />
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          {packages.map(pkg => (
            <Link
              to={`/package/${pkg.slug}`}
              key={pkg._id}
              className="package-card-link"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="travel-card">
                <img src={pkg.image} alt={pkg.name} className="travel-card-img" />
                <div className="travel-card-info">
                  <div className="travel-card-title">{pkg.name}</div>
                  <div className="travel-card-row">
                    <span className="travel-card-days">{pkg.duration}</span>
                    <span className="travel-card-price">₹{pkg.price}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <br />
    </div>
  );
}

export default PackageCard;
