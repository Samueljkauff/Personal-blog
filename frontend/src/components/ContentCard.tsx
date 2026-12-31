import { Link } from "react-router";
import type { Content } from "../interfaces/Content";
import { Button } from "./Button";

interface ContentCardProps {
    content: Content[];
    category: string;
}

export function ContentCard({ content, category }: ContentCardProps) {
    return (
        <>
            {content.map((post) => post.category === category && (
                <div
                    className="content-card relative transition-transform duration-200 ease-in-out hover:-translate-y-1"
                    key={post.id}
                >
                    <Link
                        to={`/posts/${post.id}`}
                        className="absolute inset-0 z-0"
                        aria-label={`Read ${post.title}`}
                    />

                    <div className="relative z-10 flex justify-between pointer-events-none">
                        <div>
                            <h1 className="text-2xl inline">{post.title} </h1>
                            <p className="inline text-xs font-bold">
                                {post.createdAt
                                    ? new Date(post.createdAt).toLocaleDateString("en-US", {
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric"
                                    })
                                    : "Date unavailable"}
                            </p>
                        </div>

                        <div className="flex flex-row gap-3 pointer-events-auto">
                            <Button
                                icon="edit"
                                type="button"
                                className="border border-(--text-h) aspect-square p-2"
                            />
                            <Button
                                icon="delete"
                                type="button"
                                className="bg-red-500 aspect-square p-2"
                            />
                        </div>
                    </div>

                    <p className="relative z-10 pointer-events-none">
                        {post.description}
                    </p>
                </div>
            ))}
        </>
    );
}