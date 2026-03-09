import client from "../Client";

export const fetchFeature = async () => {
  try {
    const response = await client("features", "GET");
    // return the actual data array (server may wrap it in `data`)
    return response?.data || [];
  } catch (error) {
    console.error("Error fetching features:", error);
    throw error;
  }
};

export const createFeature = async (payload) => {
  try {
    const response = await client("features/create", "POST", payload);
    return response;
  } catch (error) {
    console.error("Error creating features:", error);
    throw error;
  }
};

export const deleteFeature = async (id) => {
  try {
    const response = await client(`features/${id}`, "DELETE");
    return response;
  } catch (error) {
    console.error(`Error deleting features ${id}:`, error);
    throw error;
  }
};

export const updateFeature = async (id) => {
  try {
    const response = await client(`features/${id}`, "PUT");
    return response;
  } catch (error) {
    console.error(`Error deleting features ${id}:`, error);
    throw error;
  }
};

export const checkFeature = async (criteria) => {
  try {
    const response = await client("features/check", "POST", criteria);
    return response;
  } catch (error) {
    console.error("Error checking feature:", error);
    throw error;
  }
};
