import { NextResponse } from "next/server";
import axios from "axios";

export async function GET() {
    try {
        const res = await axios.get("https://dummyjson.com/products", {
            params: { limit: 10 },
        });   

        const mappedProducts = res.data.products.map((item: any) => ({
            ...item,
            id: item.id.toString(),
            image: item.thumbnail,
        }));

        return NextResponse.json(mappedProducts);
    } catch (error: any) {
        console.error("API Proxy Error:", error);
        return NextResponse.json(
            { error: "Failed to fetch products from source" },
            { status: 500 }
        );
    }
}
