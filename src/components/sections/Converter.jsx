import { useState } from "react";

export default function Converter() {
    const [dec, setDec] = useState("");
    const [bin, setBin] = useState("");
    const [oct, setOct] = useState("");
    const [hex, setHex] = useState("");
    const [detail, setDetail] = useState(null);

    // Two's complement state
    const [tcDec, setTcDec] = useState("");
    const [tcBits, setTcBits] = useState(8);
    const [tcResult, setTcResult] = useState(null);

    function convertFrom(src, val) {
        let d;
        try {
            if (src === "dec") d = parseInt(val, 10);
            else if (src === "bin") d = parseInt(val, 2);
            else if (src === "oct") d = parseInt(val, 8);
            else if (src === "hex") d = parseInt(val, 16);

            if (isNaN(d) || d < 0) {
                setDetail(null);
                return;
            }

            if (src !== "dec") setDec(String(d));
            else setDec(val);
            if (src !== "bin") setBin(d.toString(2));
            else setBin(val);
            if (src !== "oct") setOct(d.toString(8));
            else setOct(val);
            if (src !== "hex") setHex(d.toString(16).toUpperCase());
            else setHex(val);

            const binStr = d
                .toString(2)
                .padStart(Math.max(8, Math.ceil(d.toString(2).length / 8) * 8), "0");
            const grouped = binStr.match(/.{1,4}/g).join(" ");

            setDetail({
                decimal: d,
                binary: grouped,
                hex: `0x${d.toString(16).toUpperCase()}`,
                octal: `${d.toString(8)}₈`,
                bits: d === 0 ? 1 : Math.floor(Math.log2(d)) + 1,
            });
        } catch {
            /* ignore */
        }
    }

    function calcTwos() {
        const d = parseInt(tcDec, 10);
        if (isNaN(d)) return;
        const min = -(2 ** (tcBits - 1));
        const max = 2 ** (tcBits - 1) - 1;

        if (d < min || d > max) {
            setTcResult({
                error: `Out of range for ${tcBits}-bit signed: [${min}, ${max}]`,
            });
            return;
        }

        const unsigned = d < 0 ? 2 ** tcBits + d : d;
        const binStr = unsigned.toString(2).padStart(tcBits, "0");
        const grouped = binStr.match(/.{1,4}/g).join(" ");
        const mag = Math.abs(d).toString(2).padStart(tcBits, "0");
        const ones = mag
            .split("")
            .map((b) => (b === "0" ? "1" : "0"))
            .join("");
        const onesGrouped = ones.match(/.{1,4}/g).join(" ");

        setTcResult({
            decimal: d,
            mag: mag.match(/.{1,4}/g).join(" "),
            ones: d < 0 ? onesGrouped : null,
            twos: grouped,
            hex: `0x${unsigned
                .toString(16)
                .toUpperCase()
                .padStart(tcBits / 4, "0")}`,
        });
    }

    return (
        <div className="section">
            <div className="section-title">
                <span className="dot"></span> Interactive Converter
            </div>
            <div className="section-sub">
                Enter any value and instantly see all representations
            </div>

            <div className="converter">
                <h3>⚡ Number Base Converter</h3>
                <div className="conv-input">
                    <label>Decimal</label>
                    <input
                        type="number"
                        placeholder="e.g. 255"
                        value={dec}
                        onChange={(e) => {
                            setDec(e.target.value);
                            convertFrom("dec", e.target.value);
                        }}
                    />
                </div>
                <div className="conv-input">
                    <label>Binary</label>
                    <input
                        type="text"
                        placeholder="e.g. 11111111"
                        value={bin}
                        onChange={(e) => {
                            setBin(e.target.value);
                            convertFrom("bin", e.target.value);
                        }}
                    />
                </div>
                <div className="conv-input">
                    <label>Octal</label>
                    <input
                        type="text"
                        placeholder="e.g. 377"
                        value={oct}
                        onChange={(e) => {
                            setOct(e.target.value);
                            convertFrom("oct", e.target.value);
                        }}
                    />
                </div>
                <div className="conv-input">
                    <label>Hex</label>
                    <input
                        type="text"
                        placeholder="e.g. FF"
                        value={hex}
                        onChange={(e) => {
                            setHex(e.target.value);
                            convertFrom("hex", e.target.value);
                        }}
                    />
                </div>
                {detail && (
                    <div className="conv-result">
                        <div>
                            <span className="label">Decimal:</span>
                            <span className="val">{detail.decimal}</span>
                        </div>
                        <div>
                            <span className="label">Binary:</span>
                            <span className="val">{detail.binary}</span>
                        </div>
                        <div>
                            <span className="label">Hex:</span>
                            <span className="val">{detail.hex}</span>
                        </div>
                        <div>
                            <span className="label">Octal:</span>
                            <span className="val">{detail.octal}</span>
                        </div>
                        <div>
                            <span className="label">Bits needed:</span>
                            <span className="val">{detail.bits}</span>
                        </div>
                    </div>
                )}
            </div>

            <div className="converter">
                <h3>🔢 Two&apos;s Complement Finder</h3>
                <div className="conv-input">
                    <label>Decimal</label>
                    <input
                        type="number"
                        placeholder="e.g. -42"
                        value={tcDec}
                        onChange={(e) => setTcDec(e.target.value)}
                    />
                    <select
                        className="sim-select"
                        value={tcBits}
                        onChange={(e) => setTcBits(parseInt(e.target.value, 10))}
                    >
                        <option value={8}>8-bit</option>
                        <option value={16}>16-bit</option>
                        <option value={32}>32-bit</option>
                    </select>
                    <button className="conv-btn" onClick={calcTwos}>
                        Compute
                    </button>
                </div>
                {tcResult && (
                    <div className="conv-result">
                        {tcResult.error ? (
                            <div style={{ color: "#ef4444" }}>{tcResult.error}</div>
                        ) : (
                            <>
                                <div>
                                    <span className="label">Decimal:</span>
                                    <span className="val">{tcResult.decimal}</span>
                                </div>
                                <div>
                                    <span className="label">Binary mag:</span>
                                    <span className="val">{tcResult.mag}</span>
                                </div>
                                {tcResult.ones && (
                                    <div>
                                        <span className="label">One&apos;s comp:</span>
                                        <span className="val">{tcResult.ones}</span>
                                    </div>
                                )}
                                <div>
                                    <span className="label">Two&apos;s comp:</span>
                                    <span className="val">{tcResult.twos}</span>
                                </div>
                                <div>
                                    <span className="label">Hex:</span>
                                    <span className="val">{tcResult.hex}</span>
                                </div>
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
