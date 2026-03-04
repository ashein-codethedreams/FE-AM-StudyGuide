import { useState, useCallback, useEffect } from "react";
import Card from "../ui/Card";
import DataTable from "../ui/DataTable";

/* ── SVG Gate Shapes ── */
const gateSVGs = {
    AND: (
        <svg width="80" height="50" viewBox="0 0 80 50">
            <path d="M10 10 L40 10 Q70 10 70 25 Q70 40 40 40 L10 40 Z" fill="none" stroke="#00e5ff" strokeWidth="2" />
            <line x1="0" y1="17" x2="10" y2="17" stroke="#7c3aed" strokeWidth="2" />
            <line x1="0" y1="33" x2="10" y2="33" stroke="#7c3aed" strokeWidth="2" />
            <line x1="70" y1="25" x2="80" y2="25" stroke="#10b981" strokeWidth="2" />
        </svg>
    ),
    OR: (
        <svg width="80" height="50" viewBox="0 0 80 50">
            <path d="M10 10 Q20 10 40 10 Q70 10 70 25 Q70 40 40 40 Q20 40 10 40 Q20 25 10 10Z" fill="none" stroke="#00e5ff" strokeWidth="2" />
            <line x1="0" y1="17" x2="15" y2="17" stroke="#7c3aed" strokeWidth="2" />
            <line x1="0" y1="33" x2="15" y2="33" stroke="#7c3aed" strokeWidth="2" />
            <line x1="70" y1="25" x2="80" y2="25" stroke="#10b981" strokeWidth="2" />
        </svg>
    ),
    NOT: (
        <svg width="80" height="50" viewBox="0 0 80 50">
            <polygon points="15,10 55,25 15,40" fill="none" stroke="#00e5ff" strokeWidth="2" />
            <circle cx="58" cy="25" r="4" fill="none" stroke="#00e5ff" strokeWidth="2" />
            <line x1="0" y1="25" x2="15" y2="25" stroke="#7c3aed" strokeWidth="2" />
            <line x1="62" y1="25" x2="80" y2="25" stroke="#10b981" strokeWidth="2" />
        </svg>
    ),
    NAND: (
        <svg width="80" height="50" viewBox="0 0 80 50">
            <path d="M10 10 L35 10 Q62 10 62 25 Q62 40 35 40 L10 40 Z" fill="none" stroke="#00e5ff" strokeWidth="2" />
            <circle cx="65" cy="25" r="4" fill="none" stroke="#00e5ff" strokeWidth="2" />
            <line x1="0" y1="17" x2="10" y2="17" stroke="#7c3aed" strokeWidth="2" />
            <line x1="0" y1="33" x2="10" y2="33" stroke="#7c3aed" strokeWidth="2" />
            <line x1="69" y1="25" x2="80" y2="25" stroke="#10b981" strokeWidth="2" />
        </svg>
    ),
    NOR: (
        <svg width="80" height="50" viewBox="0 0 80 50">
            <path d="M10 10 Q18 10 35 10 Q62 10 62 25 Q62 40 35 40 Q18 40 10 40 Q18 25 10 10Z" fill="none" stroke="#00e5ff" strokeWidth="2" />
            <circle cx="65" cy="25" r="4" fill="none" stroke="#00e5ff" strokeWidth="2" />
            <line x1="0" y1="17" x2="13" y2="17" stroke="#7c3aed" strokeWidth="2" />
            <line x1="0" y1="33" x2="13" y2="33" stroke="#7c3aed" strokeWidth="2" />
            <line x1="69" y1="25" x2="80" y2="25" stroke="#10b981" strokeWidth="2" />
        </svg>
    ),
    XOR: (
        <svg width="80" height="50" viewBox="0 0 80 50">
            <path d="M14 10 Q20 10 37 10 Q65 10 65 25 Q65 40 37 40 Q20 40 14 40 Q20 25 14 10Z" fill="none" stroke="#00e5ff" strokeWidth="2" />
            <path d="M8 10 Q14 25 8 40" fill="none" stroke="#00e5ff" strokeWidth="2" />
            <line x1="0" y1="17" x2="14" y2="17" stroke="#7c3aed" strokeWidth="2" />
            <line x1="0" y1="33" x2="14" y2="33" stroke="#7c3aed" strokeWidth="2" />
            <line x1="65" y1="25" x2="80" y2="25" stroke="#10b981" strokeWidth="2" />
        </svg>
    ),
    XNOR: (
        <svg width="80" height="50" viewBox="0 0 80 50">
            <path d="M14 10 Q20 10 34 10 Q58 10 58 25 Q58 40 34 40 Q20 40 14 40 Q20 25 14 10Z" fill="none" stroke="#00e5ff" strokeWidth="2" />
            <path d="M8 10 Q14 25 8 40" fill="none" stroke="#00e5ff" strokeWidth="2" />
            <circle cx="61" cy="25" r="4" fill="none" stroke="#00e5ff" strokeWidth="2" />
            <line x1="0" y1="17" x2="14" y2="17" stroke="#7c3aed" strokeWidth="2" />
            <line x1="0" y1="33" x2="14" y2="33" stroke="#7c3aed" strokeWidth="2" />
            <line x1="65" y1="25" x2="80" y2="25" stroke="#10b981" strokeWidth="2" />
        </svg>
    ),
    BUFFER: (
        <svg width="80" height="50" viewBox="0 0 80 50">
            <polygon points="15,10 60,25 15,40" fill="none" stroke="#00e5ff" strokeWidth="2" />
            <line x1="0" y1="25" x2="15" y2="25" stroke="#7c3aed" strokeWidth="2" />
            <line x1="60" y1="25" x2="80" y2="25" stroke="#10b981" strokeWidth="2" />
        </svg>
    ),
};

const gateInfo = [
    { name: "AND", expr: "Y = A · B", desc: "Output is 1 only when ALL inputs are 1" },
    { name: "OR", expr: "Y = A + B", desc: "Output is 1 when ANY input is 1" },
    { name: "NOT", expr: "Y = Ā", desc: "Inverts the input (complement)" },
    { name: "NAND", expr: "Y = ‾(A·B)", desc: "NOT AND — universal gate" },
    { name: "NOR", expr: "Y = ‾(A+B)", desc: "NOT OR — universal gate" },
    { name: "XOR", expr: "Y = A ⊕ B", desc: "Output is 1 when inputs DIFFER" },
    { name: "XNOR", expr: "Y = ‾(A⊕B)", desc: "Output is 1 when inputs are EQUAL" },
    { name: "BUFFER", expr: "Y = A", desc: "Passes signal unchanged; used for drive strength" },
];

/* ── Truth Table data ── */
const t = (v) => ({ content: String(v), className: v ? "t1" : "t0" });
const truthRows = [
    ["0", "0", t(0), t(0), t(1), t(1), t(0), t(1), t(1)],
    ["0", "1", t(0), t(1), t(1), t(0), t(1), t(0), t(1)],
    ["1", "0", t(0), t(1), t(1), t(0), t(1), t(0), t(0)],
    ["1", "1", t(1), t(1), t(0), t(0), t(0), t(1), t(0)],
];

/* ── Gate compute ── */
function computeGate(gate, a, b) {
    switch (gate) {
        case "AND": return a & b;
        case "OR": return a | b;
        case "NOT": return a ? 0 : 1;
        case "NAND": return (a & b) ? 0 : 1;
        case "NOR": return (a | b) ? 0 : 1;
        case "XOR": return a ^ b;
        case "XNOR": return (a ^ b) ? 0 : 1;
        default: return 0;
    }
}

function gateExpr(gate, a, b, out) {
    if (gate === "NOT") return `NOT ${a} = ${out}`;
    const ops = { AND: "AND", OR: "OR", NAND: "AND", NOR: "OR", XOR: "XOR", XNOR: "XOR" };
    const wrap = ["NAND", "NOR", "XNOR"].includes(gate);
    return wrap ? `NOT(${a} ${ops[gate]} ${b}) = ${out}` : `${a} ${ops[gate]} ${b} = ${out}`;
}

export default function LogicGates() {
    const [gate, setGate] = useState("AND");
    const [a, setA] = useState(0);
    const [b, setB] = useState(0);

    const isUnary = gate === "NOT";
    const out = computeGate(gate, a, b);
    const expr = gateExpr(gate, a, b, out);

    const toggleA = useCallback(() => setA((v) => (v ? 0 : 1)), []);
    const toggleB = useCallback(() => setB((v) => (v ? 0 : 1)), []);

    return (
        <div className="section">
            <div className="section-title">
                <span className="dot"></span> Logic Gates
            </div>
            <div className="section-sub">
                The fundamental building blocks of digital circuits
            </div>

            {/* Gate cards */}
            <div className="gate-grid">
                {gateInfo.map((g) => (
                    <div className="gate-card" key={g.name}>
                        {gateSVGs[g.name]}
                        <div className="gate-name">{g.name}</div>
                        <div className="gate-expr">{g.expr}</div>
                        <div className="gate-desc">{g.desc}</div>
                    </div>
                ))}
            </div>

            {/* Truth Tables */}
            <Card title="Complete Truth Tables" tag="Reference" tagVariant="blue" style={{ marginTop: "1rem" }}>
                <div style={{ overflowX: "auto" }}>
                    <DataTable
                        className="truth-table"
                        headers={["A", "B", "AND", "OR", "NAND", "NOR", "XOR", "XNOR", "NOT A"]}
                        rows={truthRows}
                    />
                </div>
            </Card>

            {/* Interactive simulator */}
            <div className="gate-sim">
                <h3>🔬 Interactive Gate Simulator</h3>
                <div className="sim-row">
                    <span style={{ fontFamily: "var(--mono)", fontSize: ".75rem", color: "var(--muted)" }}>Gate:</span>
                    <select className="sim-select" value={gate} onChange={(e) => setGate(e.target.value)}>
                        {["AND", "OR", "NOT", "NAND", "NOR", "XOR", "XNOR"].map((g) => (
                            <option key={g} value={g}>{g}</option>
                        ))}
                    </select>

                    <span style={{ fontFamily: "var(--mono)", fontSize: ".75rem", color: "var(--muted)" }}>A:</span>
                    <button className={`bit-btn${a ? " on" : ""}`} onClick={toggleA}>{a}</button>

                    {!isUnary && (
                        <>
                            <span style={{ fontFamily: "var(--mono)", fontSize: ".75rem", color: "var(--muted)" }}>B:</span>
                            <button className={`bit-btn${b ? " on" : ""}`} onClick={toggleB}>{b}</button>
                        </>
                    )}

                    <span style={{ fontFamily: "var(--mono)", fontSize: ".75rem", color: "var(--muted)" }}>→ Y:</span>
                    <div className={`sim-out ${out ? "on" : "off"}`}>{out}</div>
                </div>
                <div style={{ fontFamily: "var(--mono)", fontSize: ".75rem", color: "var(--muted)", marginTop: ".4rem" }}>
                    {expr}
                </div>
            </div>
        </div>
    );
}
