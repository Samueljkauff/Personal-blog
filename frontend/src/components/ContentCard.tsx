import type { Content } from "../interfaces/Content";

interface ContentCardProps {
    content: Content[],
    category: string,
}

export function ContentCard({ content, category }: ContentCardProps) {
    return (
        <>
            {content.map((post) => post.category === category && (
                <div className="card flex flex-col">
                    <h1 className="text-2xl inline" >{post.title} </h1>
                    <p className="inline text-xs">
                        {post.createdAt
                            ? new Date(post.createdAt).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric"
                            })
                            : "Date unavailable"}
                    </p>
                    <p>{post.description}</p>
                </div>
            ))}
        </>
    )
}   