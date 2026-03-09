import client from "../Client";

export const fetchOrganization = async () => {
  try {
    const response = await client("organizations", "GET");
    return response?.data || [];
  } catch (error) {
    console.error("Error fetching organizations:", error);
    throw error;
  }
};

export const createOrganization = async (payload) => {
  try {
    const response = await client("organizations/create", "POST", payload);
    return response;
  } catch (error) {
    console.error("Error creating organization:", error);
    throw error;
  }
};


export const deleteOrganization = async (id) => {
  try {
    const response = await client(`organizations/${id}`, "DELETE");
    return response;
  } catch (error) {
    console.error(`Error deleting organization`, error);
    throw error;
  }
};
