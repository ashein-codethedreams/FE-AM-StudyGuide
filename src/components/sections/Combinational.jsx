import Card from "../ui/Card";
import Formula from "../ui/Formula";
import DataTable from "../ui/DataTable";

export default function Combinational() {
    return (
        <div className="section">
            <div className="section-title">
                <span className="dot"></span> Combinational Circuits
            </div>
            <div className="section-sub">
                Multiplexers, Demultiplexers, Encoders, Decoders, Comparators
            </div>

            <Card title="Combinational vs Sequential" tag="Key Concept" tagVariant="yellow">
                <DataTable
                    headers={["Feature", "Combinational", "Sequential"]}
                    rows={[
                        ["Memory", "No memory (memoryless)", "Has memory (state)"],
                        ["Output depends on", "Current inputs only", "Current inputs + previous state"],
                        ["Feedback", "No feedback path", "Feedback from outputs to inputs"],
                        ["Examples", "MUX, Decoder, Adder", "Flip-flop, Counter, Register"],
                    ]}
                />
            </Card>

            <div className="grid2">
                <Card title="Multiplexer (MUX)" tag="Exam Favorite" tagVariant="green">
                    <p>
                        A <code>2ⁿ-to-1</code> MUX selects <strong>one of 2ⁿ data inputs</strong> and routes it
                        to a single output, using <code>n</code> select lines.
                    </p>
                    <Formula>
                        {`2:1 MUX:  Y = S̄·I₀ + S·I₁\n4:1 MUX:  Y = S̄₁S̄₀·I₀ + S̄₁S₀·I₁ + S₁S̄₀·I₂ + S₁S₀·I₃`}
                    </Formula>
                    <p style={{ marginTop: ".5rem" }}>
                        <strong className="hl-cyan">Key insight:</strong> A 2ⁿ:1 MUX can implement
                        <strong> any</strong> Boolean function of n+1 variables.
                    </p>
                </Card>
                <Card title="Demultiplexer (DEMUX)">
                    <p>
                        Routes a <strong>single input</strong> to <code>one of 2ⁿ outputs</code>{" "}
                        using n select lines. The reverse of a MUX.
                    </p>
                    <Formula>
                        {`1:4 DEMUX (D = input, S₁S₀ = select):\nY₀ = D · S̄₁ · S̄₀\nY₁ = D · S̄₁ · S₀\nY₂ = D · S₁ · S̄₀\nY₃ = D · S₁ · S₀`}
                    </Formula>
                    <p style={{ marginTop: ".5rem" }}>A DEMUX works like a decoder with an enable input.</p>
                </Card>
            </div>

            <Card title="2:1 MUX Truth Table" tag="Reference" tagVariant="blue">
                <DataTable
                    className="truth-table"
                    headers={["S (Select)", "Output Y"]}
                    rows={[
                        ["0", "I₀ (passes input 0)"],
                        ["1", "I₁ (passes input 1)"],
                    ]}
                />
                <p style={{ marginTop: ".5rem" }}>
                    Think of a MUX as a digitally controlled switch — the select lines choose which input wire connects to the output.
                </p>
            </Card>

            <div className="grid2">
                <Card title="Decoder" tag="Important" tagVariant="yellow">
                    <p>
                        An <code>n-to-2ⁿ</code> decoder takes n input lines and activates{" "}
                        <strong>exactly one</strong> of 2ⁿ output lines.
                    </p>
                    <Formula>
                        {`2-to-4 Decoder (inputs A₁A₀):\nY₀ = Ā₁ · Ā₀   (active when 00)\nY₁ = Ā₁ · A₀   (active when 01)\nY₂ = A₁ · Ā₀   (active when 10)\nY₃ = A₁ · A₀   (active when 11)`}
                    </Formula>
                    <p style={{ marginTop: ".5rem" }}>
                        Used in <strong>memory address decoding</strong> — selects which memory chip to activate.
                    </p>
                </Card>
                <Card title="Encoder">
                    <p>
                        A <code>2ⁿ-to-n</code> encoder does the reverse of a decoder.
                        It converts an active input line into a binary code.
                    </p>
                    <Formula>
                        {`4-to-2 Encoder (inputs I₀-I₃):\nA₁ = I₂ + I₃\nA₀ = I₁ + I₃`}
                    </Formula>
                    <p style={{ marginTop: ".5rem" }}>
                        <strong className="hl-cyan">Priority Encoder:</strong> When multiple
                        inputs are active, the highest-priority input wins. Used in interrupt controllers.
                    </p>
                </Card>
            </div>

            <Card title="Magnitude Comparator" tag="Reference" tagVariant="blue">
                <p>
                    Compares two n-bit numbers A and B, producing three outputs:
                </p>
                <Formula>
                    {`1-bit Comparator:\nA > B  →  A · B̄\nA = B  →  A ⊙ B  =  ‾(A ⊕ B)   (XNOR)\nA < B  →  Ā · B`}
                </Formula>
                <p style={{ marginTop: ".5rem" }}>
                    Multi-bit comparators cascade from MSB to LSB. The <code>74HC85</code> is a classic 4-bit comparator IC.
                </p>
            </Card>

            <Card title="Implementing Functions with MUX" tag="Exam Technique" tagVariant="green">
                <p>
                    Any Boolean function of <code>n</code> variables can be implemented with a{" "}
                    <strong>2ⁿ⁻¹ : 1 MUX</strong> by connecting inputs to 0, 1, last variable, or its complement.
                </p>
                <Formula>
                    {`Example: F(A,B,C) = Σm(1,2,6,7) using 4:1 MUX\n\nSelect lines: A, B (two MSB variables)\nData inputs derived from C (LSB variable):\n\nAB=00: m₀=0, m₁=1 → I₀ = C\nAB=01: m₂=1, m₃=0 → I₁ = C̄\nAB=10: m₄=0, m₅=0 → I₂ = 0\nAB=11: m₆=1, m₇=1 → I₃ = 1`}
                </Formula>
            </Card>
        </div>
    );
}
