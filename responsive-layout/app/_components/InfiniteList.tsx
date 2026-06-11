"use client";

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

interface InfiniteListProps {
    products: Product[];
    loading: boolean;
    hasMore: boolean;
    lastProductRef: React.RefObject<HTMLDivElement | null>;
}

export default function InfiniteList({ products, hasMore, lastProductRef }: InfiniteListProps) {
    return (
        <div className="min-h-screen">
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="mb-10">
                    <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Products of doom</h1>
                    <p className="text-slate-600 dark:text-slate-400">Browse the infinite scrolling products or face the doom</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {products.map((product, index) => (
                        <div key={product.id} ref={index === products.length - 1 ? lastProductRef : null} className="flex flex-col bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg transition-shadow">
                            <div className="relative h-56 bg-slate-100 dark:bg-slate-950">
                                <img
                                    src={product.images[0]}
                                    alt={product.title}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.src = "https://placehold.net/600x600.png";
                                    }}
                                />
                                <div className="absolute top-3 right-3">
                                    <span className="px-2 py-1 bg-white dark:bg-slate-800 text-xs font-medium rounded text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600">{product.category.name}</span>
                                </div>
                            </div>

                            <div className="flex flex-col flex-grow p-4">
                                <div className="flex items-start justify-between gap-2 mb-2">
                                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white line-clamp-2 flex-1">{product.title}</h3>
                                    <span className="text-lg font-bold text-slate-900 dark:text-white whitespace-nowrap">${product.price}</span>
                                </div>
                                <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4">{product.description}</p>
                                <button className="w-full mt-auto py-2 px-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium rounded hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors">View Details</button>
                            </div>
                        </div>
                    ))}
                </div>

                {!hasMore && (
                    <div className="text-center py-12">
                        <p className="text-slate-600 dark:text-slate-400">That's all the products!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
