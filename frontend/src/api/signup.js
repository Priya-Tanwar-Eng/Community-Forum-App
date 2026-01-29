import API from "./api";

export const signupUser = async (userData) => {
  const res = await API.post("/signup", userData);
  return res.data;
};
