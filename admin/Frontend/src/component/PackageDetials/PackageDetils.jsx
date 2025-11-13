import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./PackageDetils.css";
import {
  getPackageDetails,
  postPackageDetail,
  updatePackageDetail,
  deletePackageDetail,
} from "../../service/packageDetails";
import { getPackageCards } from "../../service/packeageCard"; // ✅ Import to fetch packages

function PackageDetails() {
  const { packageId } = useParams();
  const [details, setDetails] = useState([]);

  // Form fields
  const [pkgId, setPkgId] = useState(packageId || "");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [itinerary, setItinerary] = useState("");
  const [inclusions, setInclusions] = useState("");
  const [exclusions, setExclusions] = useState("");
  const [notes, setNotes] = useState("");
  const [editId, setEditId] = useState(null);
  const [editMode, setEditMode] = useState(false);

  // For dropdown packages
  const [packages, setPackages] = useState([]);

  // ✅ Fetch all packages for dropdown
  useEffect(() => {
    async function fetchPackages() {
      const data = await getPackageCards();
      if (Array.isArray(data)) setPackages(data);
      else setPackages([]);
    }
    fetchPackages();
  }, []);

  // ✅ Fetch package details (filtered by packageId)
  const fetchDetails = async () => {
    try {
      const data = await getPackageDetails();

      console.log("Fetched details:", data);
      console.log("pkgId:", pkgId, "param packageId:", packageId);

      const filtered = data.filter(
        (d) =>
          String(d.packageId?._id || d.packageId) === String(pkgId || packageId)
      );

      setDetails(filtered);
    } catch (error) {
      console.error("Error fetching package details:", error);
      setDetails([]);
    }
  };

  useEffect(() => {
  if (packageId) {
    setPkgId(packageId);
    fetchDetails();
  }
}, [packageId]); 

  const resetForm = () => {
    setImage("");
    setDescription("");
    setItinerary("");
    setInclusions("");
    setExclusions("");
    setNotes("");
    setPkgId(packageId || "");
    setEditId(null);
    setEditMode(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!pkgId) {
      alert("Please select a package");
      return;
    }
    const payload = {
      packageId: pkgId,
      image,
      description,
      itinerary: itinerary.split("\n").map((i) => i.trim()).filter(Boolean),
      inclusions: inclusions.split("\n").map((i) => i.trim()).filter(Boolean),
      exclusions: exclusions.split("\n").map((i) => i.trim()).filter(Boolean),
      notes,
    };

    try {
      if (editMode && editId) {
        await updatePackageDetail(editId, payload);
        alert("Package detail updated successfully");
      } else {
        await postPackageDetail(payload);
        alert("Package detail added successfully");
      }
      fetchDetails();
      resetForm();
    } catch (error) {
      console.error("Error adding/updating package detail:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this detail?")) return;
    try {
      await deletePackageDetail(id);
      setDetails((prev) => prev.filter((d) => d._id !== id));
      alert("Package detail deleted successfully");
    } catch (error) {
      console.error("Error deleting package detail:", error);
    }
  };

  const handleEdit = (detail) => {
    setEditId(detail._id);
    setEditMode(true);
    setPkgId(detail.packageId?._id || detail.packageId);
    setImage(detail.image);
    setDescription(detail.description);
    setItinerary(Array.isArray(detail.itinerary) ? detail.itinerary.join("\n") : "");
    setInclusions(Array.isArray(detail.inclusions) ? detail.inclusions.join("\n") : "");
    setExclusions(Array.isArray(detail.exclusions) ? detail.exclusions.join("\n") : "");
    setNotes(detail.notes);
  };

  return (
    <div>
      <h2>Package Details Management</h2>

      <form onSubmit={handleSubmit} className="package-detail-form">
        <label>Select Package</label>
        <select value={pkgId} onChange={(e) => setPkgId(e.target.value)}>
          <option value="">Select package</option>
          {packages.map((pkg) => (
            <option key={pkg._id} value={pkg._id}>
              {pkg.name}-{pkg._id}
            </option>
          ))}
        </select>

        <label>Image URL</label>
        <input value={image} onChange={(e) => setImage(e.target.value)} />

        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label>Itinerary (one per line)</label>
        <textarea
          value={itinerary}
          onChange={(e) => setItinerary(e.target.value)}
        />

        <label>Inclusions (one per line)</label>
        <textarea
          value={inclusions}
          onChange={(e) => setInclusions(e.target.value)}
        />

        <label>Exclusions (one per line)</label>
        <textarea
          value={exclusions}
          onChange={(e) => setExclusions(e.target.value)}
        />

        <label>Notes</label>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} />

        <button type="submit">{editMode ? "Update" : "Add"} Detail</button>
        {editMode && (
          <button
            type="button"
            onClick={resetForm}
            style={{ marginLeft: "10px" }}
          >
            Cancel
          </button>
        )}
      </form>

      <div className="package-detail-list">
        {details.length === 0 ? (
          <p>No details found for this package.</p>
        ) : (
          details.map((detail) => {
            const pkg = packages.find(
              (p) => p._id === (detail.packageId?._id || detail.packageId)
            );
            return (
              <div key={detail._id} className="package-detail-card">
                <h4>
                  Package: {pkg ? `${pkg.name}-${pkg._id}` : detail.packageId}
                </h4>
                {detail.image && <img src={detail.image} alt="package detail" />}
                <p>
                  <strong>Description:</strong> {detail.description}
                </p>
                <p>
                  <strong>Itinerary:</strong>{" "}
                  {Array.isArray(detail.itinerary)
                    ? detail.itinerary.join(", ")
                    : detail.itinerary}
                </p>
                <p>
                  <strong>Inclusions:</strong>{" "}
                  {Array.isArray(detail.inclusions)
                    ? detail.inclusions.join(", ")
                    : detail.inclusions}
                </p>
                <p>
                  <strong>Exclusions:</strong>{" "}
                  {Array.isArray(detail.exclusions)
                    ? detail.exclusions.join(", ")
                    : detail.exclusions}
                </p>
                <p>
                  <strong>Notes:</strong> {detail.notes}
                </p>
                <div className="actions">
                  <button onClick={() => handleEdit(detail)}>Edit</button>
                  <button
                    onClick={() => handleDelete(detail._id)}
                    style={{ backgroundColor: "#dc3545" }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default PackageDetails;