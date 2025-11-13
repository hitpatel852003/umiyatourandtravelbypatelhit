// 📌 Get all services
export const getservice = async () => {
  try {
    const response = await fetch('http://localhost:3008/api/services');

    if (!response.ok) throw new Error("Failed to fetch services");

    return await response.json();
  } catch (error) {
    console.log("getservice data is not fetched", error);
  }
}

// 📌 Add a new service
export const postservice = async ({ title, description, icon }) => {
  try {
    const response = await fetch('http://localhost:3008/api/services', {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, description, icon }),
    });

    if (!response.ok) throw new Error("Failed to add service");

    return await response.json();
  } catch (error) {
    console.log("postservice data is not added", error);
  }
}

// 📌 Update a service
export const updateservice = async (id, updatedData) => {
  try {
    const response = await fetch(`http://localhost:3008/api/services/${id}`, {
      method: 'PUT',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });

    if (!response.ok) throw new Error("Failed to update service");

    return await response.json();
  } catch (error) {
    console.log("updateservice data is not updated", error);
  }
}

// 📌 Delete a service
export const deleteservice = async (id) => {
  try {
    const response = await fetch(`http://localhost:3008/api/services/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) throw new Error("Failed to delete service");

    return await response.json();
  } catch (error) {
    console.log("deleteservice data is not deleted", error);
  }
}
