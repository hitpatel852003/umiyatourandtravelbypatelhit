// 📌 Get all reviews
export const getreview = async () => {
  try {
    const response = await fetch('http://localhost:3008/api/reviews');

    if (!response.ok) throw new Error("Failed to fetch reviews");

    return await response.json();
  } catch (error) {
    console.log("getreview data is not fetched", error);
  }
}

// 📌 Add new review
export const postreview = async ({ name, location, image, avatar, review, rating }) => {
  try {
    const response = await fetch('http://localhost:3008/api/reviews', {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, location, image, avatar, review, rating }),
    });

    if (!response.ok) throw new Error("Failed to add review");

    return await response.json();
  } catch (error) {
    console.log("postreview data is not added", error);
  }
}

// 📌 Update review
export const updatereview = async (id, updatedData) => {
  try {
    const response = await fetch(`http://localhost:3008/api/reviews/${id}`, {
      method: 'PUT',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });

    if (!response.ok) throw new Error("Failed to update review");

    return await response.json();
  } catch (error) {
    console.log("review data is not updated", error);
  }
}

// 📌 Delete review
export const deletereview = async (id) => {
  try {
    const response = await fetch(`http://localhost:3008/api/reviews/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) throw new Error("Failed to delete review");

    return await response.json();
  } catch (error) {
    console.log("review data is not deleted", error);
  }
}
