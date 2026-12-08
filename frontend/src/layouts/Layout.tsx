
interface LayoutProps {
    nav: React.ReactNode;
}

export function Layout({nav}: LayoutProps) {
    return (
        <div className="w-full h-full flex justify-center">
            <div className="w-4/5 h-screen page-content">
                <header>{nav}</header>
            </div>
        </div>
    );
}