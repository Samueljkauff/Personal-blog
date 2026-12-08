import { useState } from "react";


export function Switch() {
    const [isDark, setIsDark] = useState<boolean>(true);

    return (
        <button onClick={() => setIsDark(!isDark)} className={`flex flex-row border rounded-2xl w-10 h-1/3 switch-outter hover:cursor-pointer
            ${ isDark ? 'justify-start' : 'justify-end'}`}>
            <span className="h-full w-1/2 rounded-full switch-inner"></span>
        </button>
    );
}