type Column<T> = {
    key: keyof T | string;
    header: string;
    render?: (row: T) => React.ReactNode;
    className?: string;
};

export function SimpleTable<T extends Record<string, any>>({
    columns,
    data,
    emptyText = "Tidak ada data",
}: {
    columns: Column<T>[];
    data: T[];
    emptyText?: string;
}) {
    return (
        <div className="overflow-x-auto rounded-xl border bg-white">
            <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                    <tr>
                        {columns.map((c) => (
                            <th key={String(c.key)} className="px-3 py-2 text-left font-medium text-gray-700">
                                {c.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="px-3 py-8 text-center text-gray-500">
                                {emptyText}
                            </td>
                        </tr>
                    ) : (
                        data.map((row, i) => (
                            <tr key={i} className={i % 2 ? "bg-gray-50/50" : "bg-white"}>
                                {columns.map((c) => (
                                    <td key={String(c.key)} className={`px-3 py-2 ${c.className ?? ""}`}>
                                        {c.render ? c.render(row) : String(row[c.key as keyof T] ?? "")}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
