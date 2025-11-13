// 📌 Get all image slides
export const getimageslide = async () => {
  try {
    const response = await fetch('http://localhost:3008/api/sliders');
    
    if (!response.ok) throw new Error("Failed to fetch image slides");

    return await response.json();
  } catch (error) {
    console.log("getimageslide data is not fetched", error);
  }
}

// 📌 Add new image slide
export const postimageslide = async ({ title, image }) => {
  try {
    const response = await fetch('http://localhost:3008/api/sliders', {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, image })
    });

    if (!response.ok) throw new Error("Failed to add image slide");

    return await response.json();
  } catch (error) {
    console.log("imageslide is not posted", error);
  }
}

// 📌 Update image slide
export const updateimageslide = async (id, updatedData) => {
  try {
    const response = await fetch(`http://localhost:3008/api/sliders/${id}`, {
      method: 'PUT',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData)
    });

    if (!response.ok) throw new Error("Failed to update image slide");

    return await response.json();
  } catch (error) {
    console.log("image slide data is not updated", error);
  }
}

// 📌 Delete image slide
export const deleteimageslide = async (id) => {
  try {
    const response = await fetch(`http://localhost:3008/api/sliders/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) throw new Error("Failed to delete image slide");

    return await response.json();
  } catch (error) {
    console.log("deleteimageslide is not deleted", error);
  }
}
