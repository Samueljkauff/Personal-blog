import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getPost } from "../axios/blogService";
import type { Content } from "../interfaces/Content";

export function Post() {
    const { id } = useParams();
    const [post, setPost] = useState<Content | null>(null);

    useEffect(() => {
        async function fetchPost() {
            try {
                const postId = Number(id);
                const result = await getPost(postId);
                setPost(result);
            } catch(e) {
                console.error("Failed to fetch post:", e);
            }
        }

        if (id) fetchPost();
    }, [id]);

    if (!post) {
        return <p className="w-full h-full flex justify-center items-center">Loading post...</p>;
    }

    return (
        <div className="flex h-full justify-center items-center">
            <div className="flex flex-col w-full mx-10 card h-9/10 items-center gap-3">
                <h1 className="font-bold text-4xl">{post.title}</h1>
                <p>{post.createdAt
                            ? new Date(post.createdAt).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric"
                            })
                            : "Date unavailable"}</p>
                <hr className="w-full" />
                <p>{post.description}</p>
            </div>
        </div>
    );
}