import Card from "../ui/Card";
import Formula from "../ui/Formula";
import DataTable from "../ui/DataTable";

export default function FlipFlops() {
    return (
        <div className="section">
            <div className="section-title">
                <span className="dot"></span> Flip-Flops &amp; Sequential Logic
            </div>
            <div className="section-sub">
                SR, D, JK, T flip-flops — the memory elements of digital systems
            </div>

            <Card title="Latch vs Flip-Flop" tag="Key Distinction" tagVariant="yellow">
                <DataTable
                    headers={["Feature", "Latch", "Flip-Flop"]}
                    rows={[
                        ["Trigger", "Level-triggered", "Edge-triggered (↑ or ↓)"],
                        ["Transparent", "Yes — output follows input while enabled", "No — samples only at clock edge"],
                        ["Speed", "Faster (simpler circuit)", "Slower but more predictable"],
                        ["Usage", "Simple storage", "Synchronous sequential circuits"],
                    ]}
                />
                <Formula>
                    {`Level-triggered: output changes whenever enable = 1\nEdge-triggered:  output changes only at clock transition (↑ or ↓)`}
                </Formula>
            </Card>

            <div className="grid2">
                <Card title="SR Flip-Flop (Set-Reset)" tag="Fundamental" tagVariant="blue">
                    <DataTable
                        className="truth-table"
                        headers={["S", "R", "Q(next)", "Action"]}
                        rows={[
                            ["0", "0", "Q", "Hold (no change)"],
                            ["0", "1", "0", "Reset"],
                            ["1", "0", "1", "Set"],
                            [
                                { content: "1", className: "t0" },
                                { content: "1", className: "t0" },
                                { content: "✗", className: "t0" },
                                { content: "INVALID — forbidden!", className: "t0" },
                            ],
                        ]}
                    />
                    <Formula>
                        {`Characteristic equation:\nQ(next) = S + R̄·Q\nConstraint: S·R = 0 (both HIGH is forbidden)`}
                    </Formula>
                    <p>
                        S=R=1 is <strong style={{ color: "var(--danger)" }}>invalid</strong> because it forces both
                        Q and Q̄ to the same state, violating the complementary requirement.
                    </p>
                </Card>
                <Card title="D Flip-Flop (Data/Delay)" tag="Most Common" tagVariant="green">
                    <DataTable
                        className="truth-table"
                        headers={["D", "Q(next)", "Action"]}
                        rows={[
                            ["0", "0", "Reset — stores 0"],
                            ["1", "1", "Set — stores 1"],
                        ]}
                    />
                    <Formula>
                        {`Characteristic equation:\nQ(next) = D\n\nThe output simply copies the input\nat each clock edge — no invalid states!`}
                    </Formula>
                    <p>
                        The <strong>most widely used</strong> flip-flop. Forms the basis of registers,
                        shift registers, and memory cells.
                    </p>
                </Card>
            </div>

            <div className="grid2">
                <Card title="JK Flip-Flop" tag="Universal" tagVariant="yellow">
                    <DataTable
                        className="truth-table"
                        headers={["J", "K", "Q(next)", "Action"]}
                        rows={[
                            ["0", "0", "Q", "Hold (no change)"],
                            ["0", "1", "0", "Reset"],
                            ["1", "0", "1", "Set"],
                            [
                                { content: "1", className: "t1" },
                                { content: "1", className: "t1" },
                                { content: "Q̄", className: "t1" },
                                { content: "Toggle!", className: "t1" },
                            ],
                        ]}
                    />
                    <Formula>
                        {`Characteristic equation:\nQ(next) = J·Q̄ + K̄·Q\n\nFixes SR's invalid state:\nJ=K=1 → TOGGLES output instead of error`}
                    </Formula>
                    <p>
                        Called &quot;universal&quot; because it can mimic SR, D, and T flip-flops.
                    </p>
                </Card>
                <Card title="T Flip-Flop (Toggle)">
                    <DataTable
                        className="truth-table"
                        headers={["T", "Q(next)", "Action"]}
                        rows={[
                            ["0", "Q", "Hold (no change)"],
                            [
                                { content: "1", className: "t1" },
                                { content: "Q̄", className: "t1" },
                                { content: "Toggle!", className: "t1" },
                            ],
                        ]}
                    />
                    <Formula>
                        {`Characteristic equation:\nQ(next) = T ⊕ Q  =  T·Q̄ + T̄·Q\n\nSpecial case of JK with J = K = T`}
                    </Formula>
                    <p>
                        Used in <strong>binary counters</strong> — each stage divides the clock frequency by 2.
                    </p>
                </Card>
            </div>

            <Card title="Flip-Flop Conversion Summary" tag="Memorize" tagVariant="blue">
                <DataTable
                    headers={["Convert To →", "From SR", "From D", "From JK", "From T"]}
                    rows={[
                        ["SR", "—", "S=D, R=D̄", "S=J, R=K", "S=T, R=T"],
                        ["D", "D=S", "—", "D=J", "D=T⊕Q"],
                        ["JK", "J=S, K=R", "J=D, K=D̄", "—", "J=K=T"],
                        ["T", "T=S=R", "T=D⊕Q", "T=J=K", "—"],
                    ]}
                />
            </Card>

            <Card title="Characteristic Equations Summary" tag="Formula" tagVariant="blue">
                <Formula>
                    {`SR:  Q(next) = S + R̄·Q         (constraint: S·R = 0)\nD:   Q(next) = D\nJK:  Q(next) = J·Q̄ + K̄·Q\nT:   Q(next) = T ⊕ Q`}
                </Formula>
                <p style={{ marginTop: ".5rem" }}>
                    <strong className="hl-cyan">Excitation tables</strong> are the reverse: given Q(current) and Q(next),
                    find the required inputs. Essential for sequential circuit design.
                </p>
            </Card>

            <Card title="Excitation Tables" tag="Exam Topic" tagVariant="green">
                <div className="grid2" style={{ gap: ".5rem" }}>
                    <div>
                        <p><strong className="hl-cyan">SR Excitation</strong></p>
                        <DataTable
                            className="truth-table"
                            headers={["Q", "Q(next)", "S", "R"]}
                            rows={[
                                ["0", "0", "0", "×"],
                                ["0", "1", "1", "0"],
                                ["1", "0", "0", "1"],
                                ["1", "1", "×", "0"],
                            ]}
                        />
                    </div>
                    <div>
                        <p><strong className="hl-cyan">JK Excitation</strong></p>
                        <DataTable
                            className="truth-table"
                            headers={["Q", "Q(next)", "J", "K"]}
                            rows={[
                                ["0", "0", "0", "×"],
                                ["0", "1", "1", "×"],
                                ["1", "0", "×", "1"],
                                ["1", "1", "×", "0"],
                            ]}
                        />
                    </div>
                </div>
                <p style={{ marginTop: ".6rem" }}>
                    <strong>×</strong> = don&apos;t care (can be 0 or 1). Don&apos;t-care conditions
                    are exploited in K-map simplification to get minimal expressions.
                </p>
            </Card>

            <Card title="Applications">
                <div className="grid2" style={{ gap: ".5rem" }}>
                    <div>
                        <p><strong className="hl-cyan">Registers</strong></p>
                        <p>Group of D flip-flops sharing a clock. Stores an n-bit word.</p>
                        <Formula>
                            {`4-bit Register: four D-FFs\nParallel load: all bits stored simultaneously\nShift register: bits shift one position per clock`}
                        </Formula>
                    </div>
                    <div>
                        <p><strong className="hl-cyan">Counters</strong></p>
                        <p>Chain of T flip-flops. Each stage toggles at half the previous frequency.</p>
                        <Formula>
                            {`Ripple counter: asynchronous, simple but slow\nSynchronous counter: all FFs share clock, faster\nn-bit counter: counts 0 to 2ⁿ−1`}
                        </Formula>
                    </div>
                </div>
            </Card>
        </div>
    );
}
