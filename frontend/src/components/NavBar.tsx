import { Switch } from './Switch.tsx';
import headshot from '../images/headshot.jpg'

export function NavBar() {
    return (
        <nav>
            <ul className="flex flex-row justify-between text-xl items-center h-15 mx-10 border-b">
                <img className="rounded-full w-12 object-cover aspect-square border-2" src={headshot} />
                <div className="flex flex-row gap-10">   
                    <div className="hover:cursor-pointer hover:bg-(--bg) px-2 py-1 rounded-md text-center">About</div>
                    <p>|</p>
                    <div className="hover:cursor-pointer hover:bg-(--bg) px-2 py-1 rounded-md text-center">Home</div>
                </div>
                <Switch />
            </ul>
        </nav>
    );
}