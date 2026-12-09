import { Switch } from './Switch.tsx';
import headshot from '../images/headshot.jpg'
import { Link } from 'react-router';

export function NavBar() {
    return (
        <nav>
            <ul className="flex flex-row justify-between text-xl items-center h-15 mx-10 border-b">
                <img className="rounded-full w-10 object-cover aspect-square border-2" src={headshot} />
                <div className="flex flex-row text-center">   
                    <Link to='/about' className="hover:cursor-pointer hover:bg-(--bg) py-1 rounded-md text-center px-5">About</Link>
                    <p>|</p>
                    <Link to='/' className="hover:cursor-pointer hover:bg-(--bg) py-1 rounded-md text-center px-5">Home</Link>
                </div>
                <Switch />
            </ul>
        </nav>
    );
}