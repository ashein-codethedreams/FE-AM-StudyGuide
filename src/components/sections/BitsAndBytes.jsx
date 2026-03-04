import Card from "../ui/Card";
import Formula from "../ui/Formula";
import DataTable from "../ui/DataTable";

export default function BitsAndBytes() {
    return (
        <div className="section">
            <div className="section-title">
                <span className="dot"></span> Bits &amp; Bytes
            </div>
            <div className="section-sub">
                The fundamental building blocks of all digital information
            </div>

            <div className="grid2">
                <Card title="Bit (Binary Digit)">
                    <p>
                        The smallest unit of data. A bit can hold exactly{" "}
                        <code>one of two values</code>:{" "}
                        <span className="hl-cyan">0</span> or{" "}
                        <span className="hl-cyan">1</span> (OFF / ON, False / True, Low /
                        High).
                    </p>
                    <Formula>1 bit → 2¹ = 2 possible states</Formula>
                </Card>
                <Card title="Byte">
                    <p>
                        A group of <code>8 bits</code>. The standard addressable unit of
                        memory.
                    </p>
                    <Formula>1 byte = 8 bits → 2⁸ = 256 possible values (0–255)</Formula>
                </Card>
            </div>

            <Card title="Storage Units Reference Table" tag="Memorize" tagVariant="blue">
                <DataTable
                    headers={["Unit", "Abbreviation", "Exact Bytes", "Approx."]}
                    rows={[
                        ["Byte", "B", "1", "—"],
                        ["Kilobyte", "KB", "2¹⁰ = 1,024", "~10³"],
                        ["Megabyte", "MB", "2²⁰ = 1,048,576", "~10⁶"],
                        ["Gigabyte", "GB", "2³⁰ = 1,073,741,824", "~10⁹"],
                        ["Terabyte", "TB", "2⁴⁰", "~10¹²"],
                        ["Petabyte", "PB", "2⁵⁰", "~10¹⁵"],
                    ]}
                />
            </Card>

            <div className="grid2">
                <Card title="Nibble">
                    <p>
                        Half a byte = <code>4 bits</code>. Represents one hexadecimal digit.
                    </p>
                    <Formula>1 nibble = 4 bits → 2⁴ = 16 values (0–F)</Formula>
                </Card>
                <Card title="Word">
                    <p>
                        Architecture-dependent natural unit of data. Typically 16, 32, or 64
                        bits.
                    </p>
                    <ul>
                        <li>16-bit word → 2 bytes</li>
                        <li>32-bit word → 4 bytes</li>
                        <li>64-bit word → 8 bytes</li>
                    </ul>
                </Card>
            </div>

            <Card title="Powers of 2 — Essential FE Values" tag="Key" tagVariant="yellow">
                <DataTable
                    headers={["2ⁿ", "Value", "2ⁿ", "Value"]}
                    rows={[
                        ["2⁰", "1", "2⁸", "256"],
                        ["2¹", "2", "2⁹", "512"],
                        ["2²", "4", "2¹⁰", "1,024 (1K)"],
                        ["2³", "8", "2¹²", "4,096"],
                        ["2⁴", "16", "2¹⁶", "65,536"],
                        ["2⁵", "32", "2²⁰", "1,048,576 (1M)"],
                        ["2⁶", "64", "2³²", "4,294,967,296"],
                        ["2⁷", "128", "2⁶⁴", "~1.8 × 10¹⁹"],
                    ]}
                />
            </Card>

            <Card title="n-bit System — Range of Values" tag="Formula" tagVariant="blue">
                <Formula>
                    {`Unsigned: 0 to 2ⁿ − 1\nSigned (Two's Complement): −2^(n−1) to 2^(n−1) − 1`}
                </Formula>
                <p>
                    Example — 8-bit unsigned: 0 to 255 &nbsp;|&nbsp; 8-bit signed: −128
                    to 127
                </p>
            </Card>
        </div>
    );
}
