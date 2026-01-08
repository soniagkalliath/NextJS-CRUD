"use client";
import { useEffect, useState } from "react";

interface Post {
  _id: string;
  title: string;
  description: string;
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [updateStatus,setUpdateStatus] = useState(false)
  const [updatePostId,setUpdatePostId] = useState("")
  console.log(posts)
  const fetchPosts = async () => {
    const res = await fetch("/api/posts");
    setPosts(await res.json());
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const addPost = async () => {
    await fetch("/api/posts", {
      method: "POST",
      body: JSON.stringify({ title, description }),
    });
    setTitle("");
    setDescription("");
    fetchPosts();
  };

  const viewPost = async (id:string)=>{
    const res = await fetch(`/api/posts/${id}`, { method: "GET" });
    const post = await res.json()
    setTitle(post.title)
    setDescription(post.description)
    setUpdateStatus(true)
    setUpdatePostId(post._id)
    // console.log(post)
  }

  const deletePost = async (id: string) => {
    await fetch(`/api/posts/${id}`, { method: "DELETE" });
    fetchPosts();
  };

  const updatePost = async ()=>{
    await fetch(`/api/posts/${updatePostId}`, { method: "PUT",body: JSON.stringify({ title, description }) });
    setTitle("");
    setDescription("");
    fetchPosts();
  }

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4">Next.js CRUD (MongoDB)</h1>

        <input
          className="border p-2 w-full mb-2"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <textarea
          className="border p-2 w-full mb-2"
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        {
          updateStatus ?
          <button
          onClick={updatePost}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Update Post
        </button>
          :
          
          <button
          onClick={addPost}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Post
        </button>}

        <div className="mt-6 space-y-4">
          {posts.map(post => (
            <div key={post._id} className="border p-3 rounded">
              <h3 className="font-semibold">{post.title}</h3>
              <p className="text-sm text-gray-600">{post.description}</p>
              <button
                onClick={() => viewPost(post._id)}
                className="text-orange-500 text-sm mt-2 me-5"
              >
                Update
              </button>
              <button
                onClick={() => deletePost(post._id)}
                className="text-red-500 text-sm mt-2"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
