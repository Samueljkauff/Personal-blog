import { useState } from "react";
import { Button } from "../components/Button";
import Categories from "../components/Categories";
import type { Content } from "../interfaces/Content";

interface HomeProps {
    isAdmin: boolean,
}

export function Home({ isAdmin }: HomeProps) {

    const [blogs, setBlogs] = useState<Content[]>([{
        postId: 0,
        userId: 0,
        title: '',
        description: '',
        images: '',
        createdAt: '',
        updatedAt:'',
    }]);

    const [categories, setCategories] = useState(['Coding', 'Music', 'Life']);

    const [selected, setSelected] = useState('Coding')

    function addPost() {

    }

    return (
        <div className="flex h-full min-h-0 flex-col">
            <div className="flex shrink-0 flex-col">
                {isAdmin ? <div className="flex w-full justify-end px-10 pt-2"><Button
                        label="Add Post"
                        type="button"
                        onClick={addPost}
                    /></div> : ''}
                <Categories
                    categories={categories}
                    selected={selected}
                    onChange={setSelected}
                />
            </div>
            <div className="flex min-h-0 flex-1 justify-center items-center">
                <div className="flex flex-col w-full mx-10 card justify-around h-9/10">

                </div>
            </div>
        </div>
    );
}