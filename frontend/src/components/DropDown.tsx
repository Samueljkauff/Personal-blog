
interface DropDownProps {
    label: string,
    options: string[],
    value: string,
    onChange: (value: string) => void;

}

export function DropDown({ label, options, value, onChange }: DropDownProps) {
    return (
        <div className="flex flex-col text-var(--text) w-full">
            <label className="text-sm">{label}</label>
            <select value={value} onChange={(e) => onChange(e.target.value)} className="border-b w-full p-1 focus:border-(--accent) focus:outline-none">
                <option value="choose">Choose a {label}</option>
                {options.map((option) => (
                    <option value={option}>{option}</option>
                ))}
                <option value="">other</option>
            </select>
        </div>
    )
}