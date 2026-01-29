import API from "./api";

export const loginUser = async (credentials) => {
  const res = await API.post("/login", credentials);
  return res.data;
};
