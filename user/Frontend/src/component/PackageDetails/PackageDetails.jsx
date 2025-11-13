import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getpackagedetilas } from '../../services/tourandtravelsservices';
import { Link } from 'react-router-dom';

function PackageDetails() {
  const { slug } = useParams();
  const [details, setDetails] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const response = await getpackagedetilas(slug);
        setDetails(response); // ✅ full response: { package, details }
      } catch (err) {
        console.error(err);
        setError(err.message || 'Something went wrong');
      }
    };
    if (slug) fetchDetails();
  }, [slug]);

  if (error) return <div>Error: {error}</div>;
  if (!details) return <div>Loading...</div>;

  const { package: pkg, details: det } = details;

  return (
    <>
    <div className="container py-4">
      <div className="styled-title">
          <h2>{pkg.name}</h2>
          <div className="custom-underline"></div>
        </div>
      <img src={det.image} alt={pkg.name} className="img-fluid mb-3" />

      <h4>Description</h4>
      <p>{det.description}</p>

      <h4>Itinerary</h4>
      <ul>
        {det.itinerary.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h4>Inclusions</h4>
      <ul>
        {det.inclusions.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h4>Exclusions</h4>
      <ul>
        {det.exclusions.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h4>Notes</h4>
      <p>{det.notes}</p>

      <h5>Price: ₹ {pkg.price}</h5>
      <h6>Duration: {pkg.duration}</h6>

      <Link to="/trips" className="btn btn-primary mt-3">Back to Trips</Link>
    </div>


{/* <div className="package-details">
      <div className="package-header">
        <img src={packageData.image} alt={packageData.title} className="package-image" />
        <div className="package-info">
          <h1>{packageData.title}</h1>
          <p className="price">Starting from ₹{packageData.price}</p>
          <p className="duration">Duration: {packageData.duration}</p>
          <p className="location">Destination: {packageData.destination?.name}</p>
        </div>
      </div>

      <section className="package-section">
        <h2>Overview</h2>
        <p>{packageData.overview}</p>
      </section>

      <section className="package-section">
        <h2>Itinerary</h2>
        <ul>
          {packageData.itinerary?.map((day, idx) => (
            <li key={idx}>
              <strong>Day {idx + 1}: </strong>{day}
            </li>
          ))}
        </ul>
      </section>

      <section className="package-section inclusions">
        <h2>Inclusions</h2>
        <ul>
          {packageData.inclusions?.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="package-section exclusions">
        <h2>Exclusions</h2>
        <ul>
          {packageData.exclusions?.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </section>

      {packageData.gallery?.length > 0 && (
        <section className="package-section gallery">
          <h2>Gallery</h2>
          <div className="gallery-grid">
            {packageData.gallery.map((img, idx) => (
              <img key={idx} src={img} alt={`Gallery ${idx + 1}`} />
            ))}
          </div>
        </section>
      )}
    </div> */}
    </>
  );
}

export default PackageDetails;
