// 📌 Get all contacts
export const getcontact = async () => {
  try {
    const response = await fetch('http://localhost:3008/api/contacts');
    
    if (!response.ok) throw new Error("Failed to fetch contacts");
    
    return await response.json();
  } catch (error) {
    console.log("getcontact data is not fetched", error);
  }
}

// 📌 Delete a contact
export const deletecontact = async (id) => {
  try {
    const response = await fetch(`http://localhost:3008/api/contacts/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) throw new Error("Failed to delete contact");

    return await response.json();
  } catch (error) {
    console.log("deletecontact data is not deleted", error);
  }
}
