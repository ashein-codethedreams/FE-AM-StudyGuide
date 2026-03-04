const tabs = [
    { id: "bits", label: "01 Bits & Bytes" },
    { id: "numbers", label: "02 Number Systems" },
    { id: "converter", label: "03 Converter" },
    { id: "gates", label: "04 Logic Gates" },
    { id: "boolean", label: "05 Boolean Algebra" },
    { id: "encoding", label: "06 Encoding" },
    { id: "arithmetic", label: "07 Binary Arithmetic" },
    { id: "combinational", label: "08 Combinational" },
    { id: "flipflops", label: "09 Flip-Flops" },
    { id: "quiz", label: "10 Practice Quiz" },
];

export default function Navbar({ activeTab, onTabChange }) {
    return (
        <nav>
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    className={activeTab === tab.id ? "active" : ""}
                    onClick={() => onTabChange(tab.id)}
                >
                    {tab.label}
                </button>
            ))}
        </nav>
    );
}
