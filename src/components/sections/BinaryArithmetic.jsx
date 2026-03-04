import Card from "../ui/Card";
import Formula from "../ui/Formula";
import DataTable from "../ui/DataTable";

export default function BinaryArithmetic() {
    return (
        <div className="section">
            <div className="section-title">
                <span className="dot"></span> Binary Arithmetic
            </div>
            <div className="section-sub">
                Addition, subtraction, multiplication, overflow detection
            </div>

            <Card title="Binary Addition Rules">
                <Formula>
                    {`0 + 0 = 0\n0 + 1 = 1\n1 + 0 = 1\n1 + 1 = 10  (0, carry 1)\n1 + 1 + 1 = 11  (1, carry 1)`}
                </Formula>
                <p>
                    Example: <code>1011 + 0110</code>
                </p>
                <Formula>
                    {`  1011   (11)\n+ 0110   ( 6)\n------\n  10001  (17) ← carry out from MSB`}
                </Formula>
            </Card>

            <div className="grid2">
                <Card title="Half Adder">
                    <p>Adds two 1-bit numbers. No carry-in.</p>
                    <Formula>{`Sum   = A XOR B\nCarry = A AND B`}</Formula>
                </Card>
                <Card title="Full Adder">
                    <p>Adds two bits + carry-in. Used in ripple carry adders.</p>
                    <Formula>
                        {`Sum   = A XOR B XOR Cin\nCout  = (A AND B) OR (Cin AND (A XOR B))`}
                    </Formula>
                </Card>
            </div>

            <Card title="Subtraction via Two's Complement" tag="Key Method" tagVariant="yellow">
                <Formula>{`A − B = A + (Two's complement of B)\n= A + (‾B + 1)`}</Formula>
                <p>
                    Example: <code>13 − 5</code> in 8-bit
                </p>
                <Formula>
                    {`13 = 00001101\n 5 = 00000101 → ‾5 = 11111010 → −5 = 11111011\n\n  00001101  (13)\n+ 11111011  (−5)\n----------\n 100001000  → ignore carry → 00001000 = 8 ✓`}
                </Formula>
            </Card>

            <Card title="Overflow Detection" tag="Important" tagVariant="blue">
                <p>
                    <strong>Unsigned overflow</strong>: carry-out from MSB = 1
                </p>
                <p>
                    <strong>Signed overflow</strong>: carry into MSB ≠ carry out of MSB
                </p>
                <Formula>
                    {`Overflow = Cₙ XOR Cₙ₋₁\n(where Cₙ = carry out, Cₙ₋₁ = carry into MSB)`}
                </Formula>
                <p>
                    Alternatively: overflow if two positives sum to negative, or two
                    negatives sum to positive
                </p>
            </Card>

            <Card title="Binary Multiplication">
                <Formula>
                    {`Like long multiplication but shift-and-add:\n  1011  (11)\n× 0110  ( 6)\n------\n  0000   (1011 × 0)\n 1011    (1011 × 1, shift 1)\n1011     (1011 × 1, shift 2)\n0000     (1011 × 0, shift 3)\n--------\n 1000010  = 66 ✓`}
                </Formula>
            </Card>

            <Card title="Bitwise Operations" tag="Programming" tagVariant="green">
                <DataTable
                    headers={["Operation", "Symbol", "Example", "Use Case"]}
                    rows={[
                        ["AND", "&", "1010 & 1100 = 1000", "Clear bits (masking)"],
                        ["OR", "|", "1010 | 0101 = 1111", "Set bits"],
                        ["XOR", "^", "1010 ^ 1100 = 0110", "Toggle bits, swap"],
                        ["NOT", "~", "~1010 = 0101", "Invert/complement"],
                        ["Left shift", "<<", "0011 << 1 = 0110", "Multiply by 2"],
                        ["Right shift", ">>", "1100 >> 1 = 0110", "Divide by 2"],
                    ]}
                />
            </Card>
        </div>
    );
}
