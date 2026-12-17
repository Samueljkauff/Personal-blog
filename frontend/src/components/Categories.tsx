
interface CategoryProps {
    categories: string[],
    selected: string,
    onChange: (category: string) => void;

}

function Categories({ categories, selected, onChange }: CategoryProps ) {
    return (
        <div className="flex flex-row justify-center w-full">{
            categories.map((category) => (
                <label key={category}     className={`mt-3 px-5 py-2 border-b cursor-pointer w-30 overflow-hidden truncate text-center rounded-t-lg ${
                    selected === category
                        ? "bg-(--bg)"
                        : "bg-transparent hover:bg-(--bg)/50"
                }`}>
                    <input
                        type="radio"
                        name="category"
                        value={category}
                        checked={selected === category}
                        onChange={() => onChange(category)}
                        className="appearance-none"
                    />
                    {category}
                </label>
            ))}</div>
    );
}

export default Categories;