"use client";
import { useState, useRef, useEffect } from "react";
import InfiniteList from "./InfiniteList";
import axios from "axios";
import { CardSkeleton } from "./skeletons/CardSkeleton";

interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    category: {
        id: number;
        name: string;
        slug: string;
        image: string;
        creationAt: string;
        updatedAt: string;
    };
    images: string[];
}

const API_URL = "https://api.escuelajs.co/api/v1/products";
const LIMIT = 12;

export default function DataDisplay() {
    const [products, setProducts] = useState<Product[]>([]);
    const [offset, setOffset] = useState(0);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const observer = useRef<IntersectionObserver | null>(null);
    const lastProductRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const response = await axios.get(`${API_URL}?offset=${offset}&limit=${LIMIT}`);
                const newProducts = response.data;
                setProducts((prev) => [...prev, ...newProducts]);
                setHasMore(newProducts.length === LIMIT);
            } catch (error) {
                console.error("Error fetching products:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [offset]);

    useEffect(() => {
        if (loading) return;
        if (observer.current) observer.current.disconnect();
        observer.current = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && hasMore) {
                setOffset((prev) => prev + LIMIT);
            }
        });
        if (lastProductRef.current) {
            observer.current.observe(lastProductRef.current);
        }
    }, [loading, hasMore]);

    useEffect(() => {
        return () => {
            if (observer.current) observer.current.disconnect();
        };
    }, []);

    // Show skeleton during initial load
    if (loading && products.length === 0) {
        return (
            <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 py-12">
                    <div className="mb-10">
                        <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded w-64 mb-2 animate-pulse"></div>
                        <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-48 animate-pulse"></div>
                    </div>
                    <CardSkeleton />
                </div>
            </div>
        );
    }

    return <InfiniteList products={products} loading={loading} hasMore={hasMore} lastProductRef={lastProductRef} />;
}
