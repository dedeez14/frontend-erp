export default function Loading() {
    return (
        <div className="space-y-6">
            <div>
                <div className="h-6 w-48 animate-pulse rounded bg-gray-200" />
                <div className="mt-2 h-4 w-80 animate-pulse rounded bg-gray-100" />
            </div>
            <div className="rounded-xl border bg-white p-3">
                <div className="mb-3 flex gap-2">
                    <div className="h-9 w-56 animate-pulse rounded bg-gray-100" />
                    <div className="h-9 w-40 animate-pulse rounded bg-gray-100" />
                    <div className="h-9 w-40 animate-pulse rounded bg-gray-100" />
                    <div className="ml-auto h-9 w-36 animate-pulse rounded bg-gray-200" />
                </div>
                <div className="h-64 animate-pulse rounded bg-gray-50" />
            </div>
        </div>
    );
}
