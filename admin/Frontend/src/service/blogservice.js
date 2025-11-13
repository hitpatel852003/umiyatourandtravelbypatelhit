// 📌 Get all blogs
export const getblog = async () => {
  try {
    const response = await fetch('http://localhost:3008/api/blogs');
    if (!response.ok) throw new Error("Failed to fetch blogs");
    return await response.json();
  } catch (error) {
    console.log("getblog data is not fetch", error);
  }
}

// 📌 Add a new blog
export const postblog = async ({ image, tags, title, description, link }) => {
  try {
    const response = await fetch('http://localhost:3008/api/blogs', {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ image, tags, title, description, link }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to add blog");
    }

    return await response.json();
  } catch (error) {
    console.log("postblog data is not add", error);
  }
}

// 📌 Update blog
export const updateblog = async (id, updatedData) => {
  try {
    const response = await fetch(`http://localhost:3008/api/blogs/${id}`, {
      method: 'PUT',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedData),
    });

    if (!response.ok) throw new Error("Failed to update blog");
    return await response.json();
  } catch (error) {
    console.log("updateblog data is not updated", error);
  }
}

// 📌 Delete blog
export const deleteblog = async (id) => {
  try {
    const response = await fetch(`http://localhost:3008/api/blogs/${id}`, {
      method: "DELETE"
    });

    if (!response.ok) throw new Error("Failed to delete blog");
    return await response.json();
  } catch (error) {
    console.log("deleteblog is not deleted", error);
  }
}
