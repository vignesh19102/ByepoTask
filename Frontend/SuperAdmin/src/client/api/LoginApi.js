import client from "../Client";

export const userLogin = async (payload) => {
  try {
    const response = await client("auth/login", "POST", payload);

    return response;
  } catch (error) {
    console.error("Error during login:", error);
    throw error;
  }
};
