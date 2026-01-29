import React, { useState, useEffect, useRef } from "react";
import { useCreatePost } from "../mutations/posts.mutations";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux";
import "../styles/NewPost.css";

const NewPost = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");

  const titleRef = useRef(null);
  const formRef = useRef(null);

  const navigate = useNavigate();
  const { mutate, isLoading } = useCreatePost();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);


  useEffect(() => {
    const handleClickOutside = (e) => {
      if (formRef.current && !formRef.current.contains(e.target)) {
        setError("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      setError("Title and content are required");
      return;
    }

    const newPost = {
      title,
      content: body,
      authorId: user.id,
      author: user,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      likes: 0,
      likedBy: [],
      commentCount: 0,
      tags: [],
      views: 0,
    };

    mutate(newPost, {
      onSuccess: () => {
        navigate("/");
      },
    });
  };

  return (
    <div className="newpost-container">
      <form
        ref={formRef}
        className="newpost-card"
        onSubmit={handleSubmit}
      >
        <h2>Create New Post</h2>

        {error && <p className="error-text">{error}</p>}

        <input
          ref={titleRef}
          className="newpost-input"
          placeholder="Post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="newpost-textarea"
          placeholder="Write your post..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <button className="newpost-btn" disabled={isLoading}>
          {isLoading ? "Creating..." : "Create Post"}
        </button>
      </form>
    </div>
  );
};

export default NewPost;
