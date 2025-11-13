// ✅ Get all packages
export const getPackageCards = async () => {
  try {
    const response = await fetch('http://localhost:3008/api/packagecards');
    return await response.json();
  } catch (error) {
    console.log("Package cards not fetched", error);
  }
};

// ✅ Get package details by slug
export const getPackageDetailsBySlug = async (slug) => {
  try {
    const response = await fetch(`http://localhost:3008/api/packagecards/slug/${slug}`);
    return await response.json();
  } catch (error) {
    console.log("Package details not fetched", error);
  }
};

// ✅ Post package
export const postPackageCard = async ({ name, slug, image, price, duration, destination }) => {
  try {
    const response = await fetch('http://localhost:3008/api/packagecards', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, slug, image, price, duration, destination })
    });
    return await response.json();
  } catch (error) {
    console.log("Package card not submitted", error);
  }
};

// ✅ Update package
export const updatePackageCard = async (id, updatedData) => {
  try {
    const response = await fetch(`http://localhost:3008/api/packagecards/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData)
    });
    return await response.json();
  } catch (error) {
    console.log("Package card not updated", error);
  }
};

// ✅ Delete package
export const deletePackageCard = async (id) => {
  try {
    const response = await fetch(`http://localhost:3008/api/packagecards/${id}`, {
      method: "DELETE"
    });
    return await response.json();
  } catch (error) {
    console.log("Package card not deleted", error);
  }
};
