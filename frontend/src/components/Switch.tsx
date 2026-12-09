import { useState } from "react";


export function Switch() {
    const [isDark, setIsDark] = useState<boolean>(true);

    return (
        <button onClick={() => setIsDark(!isDark)} className='flex flex-row border rounded-2xl w-10 h-1/3 switch-outter hover:cursor-pointer transition-all duration-300 ease-in-out'>
            <span className={`h-full w-1/2 rounded-full switch-inner transition-transform duration-300 ease-in-out
                ${isDark ? 'translate-x-0' : 'translate-x-full'}`}>
            </span>
        </button>
    );
}