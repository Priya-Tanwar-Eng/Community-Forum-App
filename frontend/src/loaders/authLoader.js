import { redirect } from "react-router";

export const authLoader = () => {
  const auth = JSON.parse(localStorage.getItem("auth"));

  if (!auth || !auth.accessToken) {
    return redirect("/login");
  }

  return null;
};
