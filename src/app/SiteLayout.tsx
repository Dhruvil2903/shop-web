import { Outlet, ScrollRestoration } from "react-router";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function SiteLayout() {
    return (
        <>
            <SiteHeader />
            <main>
                <Outlet />
            </main>
            <SiteFooter />
            <ScrollRestoration />
        </>
    );
}