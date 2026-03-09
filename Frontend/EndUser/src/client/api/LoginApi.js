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

export const userSignUp = async (payload) => {
  try {
    const response = await client("auth/signup", "POST", payload);

    return response;
  } catch (error) {
    console.error("Error during Signup:", error);
    throw error;
  }
};
