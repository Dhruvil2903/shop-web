import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../../lib/apiClient";
import type { ProductPage } from "../../types/product";

export function useProducts(params: URLSearchParams) {
    return useQuery({
        queryKey: ["products", params.toString],
        queryFn: ({ signal }) => apiFetch<ProductPage>(`/api/v1/products?${params}`, { signal }),
    });
}