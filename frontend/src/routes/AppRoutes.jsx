import { createBrowserRouter } from "react-router";
import Feed from "../pages/Feed";
import PostDetail from "../pages/PostDetail";
import NewPost from "../pages/NewPost";
import Layout from "../layout/Layout";
import Login from "../pages/Login";
import { authLoader } from "../loaders/authLoader";
import { postsLoader } from "../loaders/posts.loader";
import Signup from "../pages/Signup";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        Component: Feed,
        loader: postsLoader,
      },
      {
        path: "post/:id",
        Component: PostDetail,
      },
      {
        path: "new",
        Component: NewPost,
        loader: authLoader,
      },
      {
        path: "login",
        Component: Login,
      },
     {
        path: "signup",
        Component: Signup,
      },
    ],
  },
]);

export default router;
