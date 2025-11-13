// ✅ Get all destinations
export const getDestinations = async () => {
  try {
    const response = await fetch('http://localhost:3008/api/destinations');
    return await response.json();
  } catch (error) {
    console.log("Destination data is not fetched", error);
  }
};

// ✅ Post destination
export const postDestination = async ({ name, slug, image, category }) => {
  try {
    const response = await fetch('http://localhost:3008/api/destinations', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, slug, image, category })
    });
    return await response.json();
  } catch (error) {
    console.log("Destination data is not submitted", error);
  }
};

// ✅ Update destination
export const updateDestination = async (id, updatedData) => {
  try {
    const response = await fetch(`http://localhost:3008/api/destinations/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData)
    });
    return await response.json();
  } catch (error) {
    console.log("Destination data is not updated", error);
  }
};

// ✅ Delete destination
export const deleteDestination = async (id) => {
  try {
    const response = await fetch(`http://localhost:3008/api/destinations/${id}`, {
      method: "DELETE"
    });
    return await response.json();
  } catch (error) {
    console.log("Destination data is not deleted", error);
  }
};

// ✅ Get all packages of a destination (use slug)
export const getPackagesByDestination = async (slug) => {
  try {
    const response = await fetch(`http://localhost:3008/api/destinations/slug/${slug}`);
    return await response.json();
  } catch (error) {
    console.log("Packages are not fetched", error);
  }
};
