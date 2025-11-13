// ✅ Get all package details
export const getPackageDetails = async () => {
  try {
    const response = await fetch('http://localhost:3008/api/packagedetails');
    return await response.json();
  } catch (error) {
    console.log("Package details not fetched", error);
  }
};

// ✅ Post package detail
export const postPackageDetail = async ({ packageId, image, description, itinerary, inclusions, exclusions, notes }) => {
  try {
    const response = await fetch('http://localhost:3008/api/packagedetails', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ packageId, image, description, itinerary, inclusions, exclusions, notes })
    });
    return await response.json();
  } catch (error) {
    console.log("Package detail not submitted", error);
  }
};

// ✅ Update package detail
export const updatePackageDetail = async (id, updatedData) => {
  try {
    const response = await fetch(`http://localhost:3008/api/packagedetails/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData)
    });
    return await response.json();
  } catch (error) {
    console.log("Package detail not updated", error);
  }
};

// ✅ Delete package detail
export const deletePackageDetail = async (id) => {
  try {
    const response = await fetch(`http://localhost:3008/api/packagedetails/${id}`, {
      method: "DELETE"
    });
    return await response.json();
  } catch (error) {
    console.log("Package detail not deleted", error);
  }
};

// ✅ Get single package detail by ID
export const getPackageDetailById = async (id) => {
  try {
    const response = await fetch(`http://localhost:3008/api/packagedetails/${id}`);
    return await response.json();
  } catch (error) {
    console.log("Package detail not fetched by ID", error);
  }
};

// Get package details for a specific packageId
export const getPackageDetailsByPackageId = async (packageId) => {
  try {
    const response = await fetch(`http://localhost:3008/api/packagedetails/package/${packageId}`);
    return await response.json();
  } catch (error) {
    console.log("Package details by packageId not fetched", error);
  }
};