// ✅ Get all teams
export const getteam = async () => {
  try {
    const response = await fetch('http://localhost:3008/api/teams');
    if (!response.ok) throw new Error("Failed to fetch team data");
    return await response.json();
  } catch (error) {
    console.log("❌ getteam data is not fetched", error);
  }
};

// ✅ Add new team
export const postteam = async ({ name, image }) => {
  try {
    const response = await fetch('http://localhost:3008/api/teams', {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, image }),
    });
    if (!response.ok) throw new Error("Failed to add team");
    return await response.json();
  } catch (error) {
    console.log("❌ postteam data is not added", error);
  }
};

// ✅ Update team
export const updateteam = async (id, updatedData) => {
  try {
    const response = await fetch(`http://localhost:3008/api/teams/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });
    if (!response.ok) throw new Error("Failed to update team");
    return await response.json();
  } catch (error) {
    console.log("❌ team data is not updated", error);
  }
};

// ✅ Delete team
export const deleteteam = async (id) => {
  try {
    const response = await fetch(`http://localhost:3008/api/teams/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete team");
    return await response.json();
  } catch (error) {
    console.log("❌ deleteteam data is not deleted", error);
  }
};
