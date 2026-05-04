import React from 'react';

export const Skeleton = ({ className }) => (
    <div className={`animate-pulse bg-gray-200 rounded ${className}`}></div>
);

export const ProductSkeleton = () => (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <Skeleton className="aspect-[4/5] rounded-xl mb-6" />
        <div className="text-center px-2 pb-2 flex flex-col items-center">
            <Skeleton className="h-2 w-20 mb-2" />
            <Skeleton className="h-4 w-32 mb-3" />
            <Skeleton className="h-4 w-16" />
        </div>
    </div>
);

export const CategorySkeleton = () => (
    <div className="relative h-[400px] bg-gray-100 rounded-2xl overflow-hidden">
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
            <Skeleton className="h-8 w-40 mb-4" />
            <Skeleton className="h-8 w-24" />
        </div>
    </div>
);

export const OrderSkeleton = () => (
    <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gray-50/50">
            <div className="space-y-2">
                <Skeleton className="h-2 w-24" />
                <Skeleton className="h-6 w-48" />
            </div>
            <div className="text-right space-y-2 flex flex-col items-end">
                <Skeleton className="h-2 w-16 mb-1" />
                <Skeleton className="h-8 w-32" />
            </div>
        </div>
        <div className="p-6 sm:p-8">
            <div className="space-y-6">
                {[1, 2].map(i => (
                    <div key={i} className="flex items-center gap-6">
                        <Skeleton className="w-20 h-20 rounded-2xl flex-shrink-0" />
                        <div className="flex-grow space-y-2">
                            <Skeleton className="h-4 w-40" />
                            <Skeleton className="h-3 w-20" />
                        </div>
                        <Skeleton className="h-4 w-16" />
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export const AdminStatsSkeleton = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-4">
                    <Skeleton className="w-12 h-12 rounded-xl" />
                    <Skeleton className="h-4 w-20 rounded-full" />
                </div>
                <Skeleton className="h-10 w-24" />
            </div>
        ))}
    </div>
);

export const AdminTableSkeleton = ({ rows = 5, cols = 4 }) => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-gray-50 border-b border-gray-100 px-6 py-4">
            <div className="flex gap-4">
                {Array(cols).fill(0).map((_, i) => <Skeleton key={i} className="h-4 flex-1" />)}
            </div>
        </div>
        <div className="p-6 space-y-6">
            {Array(rows).fill(0).map((_, i) => (
                <div key={i} className="flex gap-4">
                    {Array(cols).fill(0).map((_, j) => <Skeleton key={j} className="h-6 flex-1" />)}
                </div>
            ))}
        </div>
    </div>
);
