export default function DataTable({ headers, rows, className = "" }) {
    return (
        <table className={className}>
            <thead>
                <tr>
                    {headers.map((h, i) => (
                        <th key={i}>{h}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {rows.map((row, ri) => (
                    <tr key={ri}>
                        {row.map((cell, ci) => {
                            if (typeof cell === "object" && cell.colSpan) {
                                return (
                                    <td key={ci} colSpan={cell.colSpan}>
                                        {cell.content}
                                    </td>
                                );
                            }
                            if (typeof cell === "object" && cell.className) {
                                return (
                                    <td key={ci} className={cell.className}>
                                        {cell.content}
                                    </td>
                                );
                            }
                            return <td key={ci}>{cell}</td>;
                        })}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
