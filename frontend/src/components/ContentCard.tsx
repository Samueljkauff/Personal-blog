import { Link } from "react-router";
import type { Content } from "../interfaces/Content";

interface ContentCardProps {
    content: Content[],
    category: string,
}

export function ContentCard({ content, category }: ContentCardProps) {
    return (
        <>
            {content.map((post) => post.category === category && (
                <Link to={`/posts/${post.id}`} className="content-card inline transition-transform duration-200 ease-in-out hover:-translate-y-1" key={post.id}>
                    <h1 className="text-2xl inline" >{post.title} </h1>
                    <p className="inline text-xs font-bold">
                        {post.createdAt
                            ? new Date(post.createdAt).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric"
                            })
                            : "Date unavailable"}
                    </p>
                    <p>{post.description}</p>
                </Link>
            ))}
        </>
    )
}   