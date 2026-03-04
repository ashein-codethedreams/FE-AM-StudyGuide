import Card from "../ui/Card";
import Formula from "../ui/Formula";
import DataTable from "../ui/DataTable";

export default function Encoding() {
    return (
        <div className="section">
            <div className="section-title">
                <span className="dot"></span> Data Encoding
            </div>
            <div className="section-sub">BCD, Gray Code, ASCII, Parity, Hamming</div>

            <div className="grid2">
                <Card title="BCD (Binary Coded Decimal)">
                    <p>
                        Each decimal digit encoded as <code>4 bits</code>.
                    </p>
                    <Formula>
                        {`395 in BCD:\n3 → 0011\n9 → 1001\n5 → 0101\n→ 0011 1001 0101`}
                    </Formula>
                    <p>Note: BCD wastes 6 combinations (1010–1111 unused per digit)</p>
                </Card>
                <Card title="Gray Code (Reflected)">
                    <p>
                        Adjacent values differ by exactly <code>1 bit</code>. Minimizes
                        errors in physical encoders.
                    </p>
                    <Formula>
                        {`Dec → Gray: G = B XOR (B >> 1)\nDec  Binary  Gray\n 0    000     000\n 1    001     001\n 2    010     011\n 3    011     010\n 4    100     110`}
                    </Formula>
                </Card>
            </div>

            <Card title="ASCII Encoding" tag="Reference" tagVariant="blue">
                <p>
                    American Standard Code for Information Interchange —{" "}
                    <code>7 bits</code>, 128 characters (extended ASCII uses 8 bits)
                </p>
                <DataTable
                    headers={["Character", "Dec", "Hex", "Binary"]}
                    rows={[
                        ["'A'", "65", "0x41", "0100 0001"],
                        ["'Z'", "90", "0x5A", "0101 1010"],
                        ["'a'", "97", "0x61", "0110 0001"],
                        ["'0'", "48", "0x30", "0011 0000"],
                        ["Space", "32", "0x20", "0010 0000"],
                        ["NUL", "0", "0x00", "0000 0000"],
                    ]}
                />
                <p style={{ marginTop: ".5rem" }}>
                    Key: lowercase = uppercase + 32₁₀ (bit 5 differs)
                </p>
            </Card>

            <Card title="Parity Bits — Error Detection" tag="Exam Topic" tagVariant="green">
                <Formula>
                    {`Even Parity: total 1s in message+parity = EVEN\nOdd Parity:  total 1s in message+parity = ODD`}
                </Formula>
                <p>
                    Example — data <code>1011010</code> (four 1s):
                </p>
                <Formula>
                    {`Even parity bit = 0  → 10110100  (still 4 ones = even ✓)\nOdd  parity bit = 1  → 10110101  (5 ones = odd ✓)`}
                </Formula>
                <p>
                    Parity detects <strong>1-bit errors</strong> only (cannot correct or
                    detect 2-bit errors)
                </p>
            </Card>

            <Card title="Hamming Code — Error Correction" tag="Advanced" tagVariant="yellow">
                <p>
                    Hamming(7,4): 4 data bits + 3 parity bits → can{" "}
                    <strong>detect and correct</strong> 1-bit errors
                </p>
                <Formula>
                    {`Parity bit positions: 1, 2, 4, 8, 16... (powers of 2)\np₁ covers positions: 1,3,5,7,9,11...\np₂ covers positions: 2,3,6,7,10,11...\np₄ covers positions: 4,5,6,7,12,13...\n\nError position = sum of failed parity checks\nExample: p₁ fails + p₂ fails → error at position 1+2=3`}
                </Formula>
                <p>
                    Minimum Hamming distance for single error correction:{" "}
                    <strong>d = 3</strong>
                </p>
            </Card>

            <Card title="IEEE 754 Floating Point" tag="Reference" tagVariant="blue">
                <DataTable
                    headers={["Format", "Total Bits", "Sign", "Exponent", "Mantissa"]}
                    rows={[
                        ["Single (float)", "32", "1", "8", "23"],
                        ["Double", "64", "1", "11", "52"],
                    ]}
                />
                <Formula>
                    {`Value = (−1)^S × 1.Mantissa × 2^(Exponent − Bias)\nBias: 127 (single), 1023 (double)\n\nExample: 0 | 10000000 | 10000000000000000000000\n= +1.1₂ × 2^(128−127) = 1.5 × 2¹ = 3.0`}
                </Formula>
            </Card>
        </div>
    );
}
