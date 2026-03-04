import Card from "../ui/Card";
import Formula from "../ui/Formula";
import DataTable from "../ui/DataTable";

export default function BooleanAlgebra() {
    return (
        <div className="section">
            <div className="section-title">
                <span className="dot"></span> Boolean Algebra
            </div>
            <div className="section-sub">
                Laws, theorems, and simplification techniques
            </div>

            <Card title="Fundamental Laws" tag="Memorize" tagVariant="blue">
                <DataTable
                    headers={["Law", "AND Form", "OR Form"]}
                    rows={[
                        ["Identity", "A · 1 = A", "A + 0 = A"],
                        ["Null (Annihilator)", "A · 0 = 0", "A + 1 = 1"],
                        ["Idempotent", "A · A = A", "A + A = A"],
                        ["Complement", "A · Ā = 0", "A + Ā = 1"],
                        ["Double Negation", { content: "‾‾A = A", colSpan: 2 }],
                        ["Commutative", "A · B = B · A", "A + B = B + A"],
                        ["Associative", "(A·B)·C = A·(B·C)", "(A+B)+C = A+(B+C)"],
                        ["Distributive", "A·(B+C) = A·B + A·C", "A+(B·C) = (A+B)·(A+C)"],
                        ["Absorption", "A·(A+B) = A", "A + A·B = A"],
                    ]}
                />
            </Card>

            <Card title="De Morgan's Theorems" tag="Critical" tagVariant="yellow">
                <Formula>
                    {`‾(A · B) = Ā + B̄    ← NAND = NOT-A OR NOT-B\n‾(A + B) = Ā · B̄    ← NOR  = NOT-A AND NOT-B`}
                </Formula>
                <p>
                    To apply: <strong>break the bar, change the operator</strong>
                </p>
                <p>Example: Simplify ‾(‾A · B)</p>
                <Formula>
                    {`= ‾(‾A) + ‾B  [De Morgan]\n= A + ‾B       [Double Negation]`}
                </Formula>
            </Card>

            <Card title="SOP & POS Forms" tag="Exam Form" tagVariant="green">
                <p>
                    <strong className="hl-cyan">Sum of Products (SOP)</strong> — ORing AND
                    terms (minterms)
                </p>
                <Formula>F = A·B·C + A·B̄·C + Ā·B·C</Formula>
                <p>
                    <strong className="hl-cyan">Product of Sums (POS)</strong> — ANDing OR
                    terms (maxterms)
                </p>
                <Formula>F = (A+B+C)·(A+B̄+C)·(Ā+B+C)</Formula>
                <p style={{ marginTop: ".6rem" }}>
                    <strong className="hl-cyan">Minterm</strong> m<sub>i</sub>: product
                    term where all vars appear (complemented if bit=0)
                    <br />
                    <strong className="hl-cyan">Maxterm</strong> M<sub>i</sub>: sum term
                    where all vars appear (complemented if bit=1)
                </p>
            </Card>

            <Card
                title="Karnaugh Map (K-Map) Simplification"
                tag="Key Technique"
                tagVariant="yellow"
            >
                <p>
                    K-maps visually minimize Boolean expressions by grouping 1s in powers
                    of 2 (1,2,4,8,…)
                </p>
                <Formula>
                    {`Rules:\n• Groups must be rectangles of size 2ⁿ (1,2,4,8,16...)\n• Groups wrap around edges (toroidal)\n• Use LARGEST possible groups\n• Each group of 2ⁿ cells eliminates n variables\n• All 1s must be covered; 0s never included (in SOP)`}
                </Formula>
                <p>2-variable K-map (AB):</p>
                <div style={{ overflowX: "auto" }}>
                    <DataTable
                        className="truth-table"
                        headers={["", "B=0", "B=1"]}
                        rows={[
                            ["A=0", "m₀", "m₁"],
                            ["A=1", "m₂", "m₃"],
                        ]}
                    />
                </div>
            </Card>

            <Card title="Universal Gates" tag="Important" tagVariant="blue">
                <p>
                    <strong className="hl-cyan">NAND and NOR</strong> are universal — any
                    logic circuit can be built using only NANDs or only NORs.
                </p>
                <Formula>
                    {`NOT using NAND:  Ā = ‾(A·A)\nAND using NAND:  A·B = ‾(‾(A·B)·‾(A·B))  →  double NAND\nOR using NAND:   A+B = ‾(‾A·‾B)  →  De Morgan`}
                </Formula>
            </Card>
        </div>
    );
}
