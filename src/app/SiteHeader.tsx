import { Link } from "react-router";

export function SiteHeader() {
    return (
        <header className="flex gap-6 border-b border-line px-10 py-4">
            <Link to="/">Home</Link>
            <Link to="/products">shoes</Link>
        </header>
    );
}