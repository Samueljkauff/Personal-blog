import { Outlet } from "react-router";

interface LayoutProps {
    nav: React.ReactNode;
}

export function Layout({nav}: LayoutProps) {
    return (
        <div className="w-full h-full flex justify-center">
            <div className="w-4/5 h-screen flex flex-col page-content">
                <header className="shrink-0">{nav}</header>
                <main className="flex-1 min-h-0 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}