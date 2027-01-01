import { createBrowserRouter } from "react-router";
import { SiteLayout } from "./SiteLayout";
import { HomePage } from "../features/home/HomePage";
import { ProductListPage } from "../features/products/ProductListPage";

export const router = createBrowserRouter([
    {
        element: <SiteLayout />,
        children: [
            {path: "/", element:<HomePage />},
            {path: "/products", element:<ProductListPage />},
            {path: "*", element:<p className="p-10">Page not found</p>},
        ]
    }
]);