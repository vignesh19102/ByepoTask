import client from "../Client";

export const fetchUsers = async () => {
  try {
    const response = await client("users", "GET");
    // return the actual data array (server may wrap it in `data`)
    return response?.data || [];
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};

export const createUser = async (payload) => {
  try {
    const response = await client("users/create", "POST", payload);
    return response;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

export const deleteUser = async (id) => {
  try {
    const response = await client(`users/${id}`, "DELETE");
    return response;
  } catch (error) {
    console.error(`Error deleting user ${id}:`, error);
    throw error;
  }
};
