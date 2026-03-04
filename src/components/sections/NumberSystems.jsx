import Card from "../ui/Card";
import Formula from "../ui/Formula";
import DataTable from "../ui/DataTable";

export default function NumberSystems() {
    return (
        <div className="section">
            <div className="section-title">
                <span className="dot"></span> Number Systems
            </div>
            <div className="section-sub">
                Binary, Octal, Decimal, Hexadecimal — and conversion methods
            </div>

            <div className="grid2">
                <Card title="Binary (Base 2)">
                    <p>
                        Digits: <code>0, 1</code> &nbsp; Subscript:{" "}
                        <span className="hl-cyan">(…)₂</span>
                    </p>
                    <Formula>
                        {`1011₂ = 1×2³ + 0×2² + 1×2¹ + 1×2⁰\n      = 8 + 0 + 2 + 1 = 11₁₀`}
                    </Formula>
                </Card>
                <Card title="Octal (Base 8)">
                    <p>
                        Digits: <code>0–7</code> &nbsp; Subscript:{" "}
                        <span className="hl-cyan">(…)₈</span>
                    </p>
                    <Formula>
                        {`137₈ = 1×8² + 3×8¹ + 7×8⁰\n      = 64 + 24 + 7 = 95₁₀`}
                    </Formula>
                </Card>
                <Card title="Decimal (Base 10)">
                    <p>
                        Digits: <code>0–9</code> &nbsp; Our everyday system.
                    </p>
                    <Formula>342₁₀ = 3×10² + 4×10¹ + 2×10⁰</Formula>
                </Card>
                <Card title="Hexadecimal (Base 16)">
                    <p>
                        Digits: <code>0–9, A–F</code> &nbsp; Subscript:{" "}
                        <span className="hl-cyan">(…)₁₆</span> or{" "}
                        <span className="hl-cyan">0x…</span>
                    </p>
                    <Formula>
                        {`2AF₁₆ = 2×16² + 10×16¹ + 15×16⁰\n      = 512 + 160 + 15 = 687₁₀`}
                    </Formula>
                </Card>
            </div>

            <Card title="Hex Digit Reference" tag="Memorize" tagVariant="blue">
                <DataTable
                    headers={["Dec", "Binary", "Octal", "Hex"]}
                    rows={[
                        ["0", "0000", "0", "0"],
                        ["1", "0001", "1", "1"],
                        ["2", "0010", "2", "2"],
                        ["3", "0011", "3", "3"],
                        ["4", "0100", "4", "4"],
                        ["5", "0101", "5", "5"],
                        ["6", "0110", "6", "6"],
                        ["7", "0111", "7", "7"],
                        ["8", "1000", "10", "8"],
                        ["9", "1001", "11", "9"],
                        ["10", "1010", "12", "A"],
                        ["11", "1011", "13", "B"],
                        ["12", "1100", "14", "C"],
                        ["13", "1101", "15", "D"],
                        ["14", "1110", "16", "E"],
                        ["15", "1111", "17", "F"],
                    ]}
                />
            </Card>

            <Card title="Conversion Methods" tag="Algorithm" tagVariant="green">
                <p>
                    <strong className="hl-cyan">Decimal → Binary</strong> (repeated
                    division by 2, read remainders bottom-up)
                </p>
                <Formula>
                    {`25 ÷ 2 = 12 R 1\n12 ÷ 2 =  6 R 0\n 6 ÷ 2 =  3 R 0\n 3 ÷ 2 =  1 R 1\n 1 ÷ 2 =  0 R 1\n→ Read remainders upward: 25₁₀ = 11001₂`}
                </Formula>
                <p>
                    <strong className="hl-cyan">Binary → Hex</strong> (group 4 bits from
                    right, convert each group)
                </p>
                <Formula>1010 1111₂  →  A    F₁₆  =  0xAF</Formula>
                <p>
                    <strong className="hl-cyan">Binary → Octal</strong> (group 3 bits
                    from right)
                </p>
                <Formula>001 010 111₂  →  1   2   7₈  =  127₈</Formula>
            </Card>

            <Card title="Signed Representations" tag="Important" tagVariant="yellow">
                <DataTable
                    headers={["Method", "Positive", "Negative (−3 in 4-bit)", "Range (n-bit)"]}
                    rows={[
                        ["Sign-Magnitude", "0xxx", "1011", "−(2^(n−1)−1) to +(2^(n−1)−1)"],
                        [
                            "One's Complement",
                            "0011",
                            "1100 (flip all bits)",
                            "same, two zeros",
                        ],
                        [
                            <strong key="tc">Two's Complement</strong>,
                            "0011",
                            "1101 (flip+1)",
                            "−2^(n−1) to 2^(n−1)−1",
                        ],
                    ]}
                />
                <Formula>
                    {`Two's Complement: flip all bits, then add 1\n−3 in 8-bit: 00000011 → 11111100 + 1 = 11111101`}
                </Formula>
                <p>
                    Two's complement is used by virtually all modern computers. Only one
                    zero representation.
                </p>
            </Card>
        </div>
    );
}
