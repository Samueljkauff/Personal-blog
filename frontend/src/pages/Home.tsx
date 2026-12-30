import { useEffect, useState } from "react";
import { Button } from "../components/Button";
import Categories from "../components/Categories";
import type { Content } from "../interfaces/Content";
import Dialog from "../components/Dialog";
import { createContent, getContent } from "../axios/blogService";
import { ContentCard } from "../components/ContentCard";

interface HomeProps {
    isAdmin: boolean,
}

interface InputConfig {
    name: string;
    type: 'text' | 'textarea';
    label: string;
    placeholder: string;
}

export function Home({ isAdmin }: HomeProps) {

    const [categories, setCategories] = useState([] as string[]);
    const [selected, setSelected] = useState(categories[0]);

    useEffect(() => {
        async function fetchPosts() {
            try {
                const posts = await getContent();
                setBlogs(posts);
                const categories = [
                ...new Set(posts.map((post: Content) => post.category))
                ] as string[];

            setCategories(categories);

            console.log(posts);
            console.log(categories);
            } catch(e) {
                console.error('ERROR: ', e)
            }
        }

        fetchPosts();
    }, [])

    const [blogs, setBlogs] = useState<Content[]>([{
        postId: 0,
        userId: 0,
        title: '',
        category: '',
        description: '',
        images: '',
        createdAt: '',
        updatedAt:'',
    }]);

    useEffect(() => {
        if (categories.length > 0) {
            setSelected(categories[0]);
        }
    }, [categories]);

    const [inputs, setInput] = useState<InputConfig[]>([
        {
            name: 'title',
            type: 'text',
            label: 'Title',
            placeholder: 'Enter your title'
        },
        {
            name: 'description',
            type: 'textarea',
            label: 'Description',
            placeholder: 'Enter your description'
        },
        {
            name: 'images',
            type: 'text',
            label: 'Images',
            placeholder: 'Enter your images'
        }
    ]);

    const [isDialogOpen, setIsDialogOpen] = useState(false);

    async function addPost(data: Record<string, string>) {
        const content = {
            postId: 0,
            userId: 0,
            title: '',
            category: '',
            description: '',
            images: '',
            createdAt: '',
            updatedAt:'',
            ...data
        }
        try {
            const result = await createContent(content);
            console.log(result)
            setIsDialogOpen(false);
        } catch(e) {
            console.error("Failed to create post:", e);
        }
    }

    return (
        <div className="flex h-full min-h-0 flex-col">
            <div className="flex shrink-0 flex-col">
                {isAdmin ? <div className="flex w-full justify-end px-10 pt-2"><Button
                        label="Add Post"
                        type="button"
                        onClick={() => setIsDialogOpen(true)}
                    /></div> : ''}
                <Categories
                    categories={categories}
                    selected={selected}
                    onChange={setSelected}
                />
            </div>
            <div className="flex min-h-0 flex-1 justify-center items-center">
                <div className="flex flex-col w-full mx-10 card justify-around h-9/10">
                    <ContentCard content={blogs} category={selected} />
                </div>
            </div>
            {isDialogOpen && (
                <Dialog
                    inputs={inputs}
                    categories={categories}
                    onSubmit={addPost}
                    onClose={() => setIsDialogOpen(false)}
                />
            )}
        </div>
    );
}