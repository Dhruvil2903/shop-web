export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  imageUrl: string;
  category: "trail" | "road" | "hiking" | "gear";
}

export interface ProductPage {
  content: Product[];
  page: {
    number: number;
    size: number;
    totalElements: number;
    totalPages: number;
  };
}
