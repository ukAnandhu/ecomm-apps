import { create } from "zustand";
import axios from "axios";
import { Product } from "@/types/product";

interface ProductState {
    products: Product[];
    loading: boolean;
    error: string | null;
    fetchProducts: () => Promise<void>;
}

export const useProductStore = create<ProductState>((set, get) => ({
    products: [],
    loading: false,
    error: null,

    fetchProducts: async () => {
        // Avoid re-fetching if data already exists
        if (get().products.length > 0) return;

        set({ loading: true, error: null });
        try {
            // Call our local server-side proxy instead of external URL
            const res = await axios.get("/api/products");

            set({ products: res.data, loading: false });
        } catch (err: any) {
            console.error("Store Fetch Error:", err);
            set({ error: err.message || "Failed to fetch products", loading: false });
        }
    },
}));
