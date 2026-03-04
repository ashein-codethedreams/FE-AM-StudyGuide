const questions = [
    // ──── ORIGINAL: Number Systems & Bits ────
    {
        q: "What is the decimal value of the binary number 10110₂?",
        opts: ["20", "22", "26", "18"],
        ans: 1,
        exp: "10110₂ = 1×16 + 0×8 + 1×4 + 1×2 + 0×1 = 16+4+2 = 22",
    },
    {
        q: "How many bytes are in 1 Megabyte (using binary prefix)?",
        opts: ["1,000", "1,024", "1,048,576", "1,000,000"],
        ans: 2,
        exp: "1 MB = 2²⁰ = 1,048,576 bytes",
    },
    {
        q: "What is 0xFF in decimal?",
        opts: ["128", "255", "256", "127"],
        ans: 1,
        exp: "0xFF = 15×16 + 15 = 240 + 15 = 255",
    },

    // ──── ORIGINAL: Logic Gates & Boolean Algebra ────
    {
        q: "Which gate outputs 1 ONLY when all inputs are 1?",
        opts: ["OR", "XOR", "NAND", "AND"],
        ans: 3,
        exp: "AND gate: output = 1 only when every input is 1",
    },
    {
        q: "De Morgan's theorem states that ‾(A·B) equals:",
        opts: ["Ā·B̄", "A+B", "Ā+B̄", "‾A·B̄"],
        ans: 2,
        exp: "De Morgan: ‾(A·B) = Ā + B̄. 'Break the bar, change the operator'",
    },
    {
        q: "What is the Two's complement of 00000101 (5) in 8-bit?",
        opts: ["11111010", "11111011", "10000101", "11110101"],
        ans: 1,
        exp: "Step 1 — flip all bits: 11111010. Step 2 — add 1: 11111011. Result = −5 in two's complement.",
    },
    {
        q: "A NAND gate with both inputs tied together acts as a:",
        opts: ["AND gate", "OR gate", "NOT gate", "Buffer"],
        ans: 2,
        exp: "NAND(A,A) = ‾(A·A) = ‾A — this is a NOT (inverter)",
    },
    {
        q: "How many bits are needed to represent the number 200 in unsigned binary?",
        opts: ["6", "7", "8", "9"],
        ans: 2,
        exp: "2⁷=128, 2⁸=256. 200 ≥ 128, so 8 bits needed. ⌊log₂(200)⌋+1 = 7+1 = 8",
    },

    // ──── ORIGINAL: Encoding & Arithmetic ────
    {
        q: "In BCD encoding, the decimal digit 7 is represented as:",
        opts: ["0011", "0111", "0101", "1001"],
        ans: 1,
        exp: "BCD encodes each decimal digit in 4 bits: 7 → 0111",
    },
    {
        q: "XOR of a number with itself always equals:",
        opts: ["1", "The number itself", "0", "Its complement"],
        ans: 2,
        exp: "A XOR A = 0 for every bit. This property is used in register clearing and swap algorithms.",
    },
    {
        q: "What is the range of signed 8-bit two's complement integers?",
        opts: ["0 to 255", "−127 to 127", "−128 to 127", "−128 to 128"],
        ans: 2,
        exp: "−2^(8−1) to 2^(8−1)−1 = −128 to 127",
    },
    {
        q: "Which Boolean law states A + A·B = A?",
        opts: ["Distributive", "Absorption", "De Morgan's", "Associative"],
        ans: 1,
        exp: "Absorption law: A + A·B = A. Also A·(A+B) = A",
    },
    {
        q: "The hexadecimal number 2B₁₆ in decimal is:",
        opts: ["43", "45", "27", "39"],
        ans: 0,
        exp: "2×16 + 11 = 32 + 11 = 43",
    },
    {
        q: "Even parity bit for data 1011001:",
        opts: ["0", "1", "Depends on system", "Cannot determine"],
        ans: 0,
        exp: "1011001 has four 1s (1+0+1+1+0+0+1 = 4, which is even). To keep total even, parity bit = 0.",
    },
    {
        q: "Left-shifting a binary number by 2 positions is equivalent to:",
        opts: ["Adding 2", "Multiplying by 2", "Multiplying by 4", "Dividing by 4"],
        ans: 2,
        exp: "Left shift by n = multiply by 2ⁿ. Shift by 2 = ×4",
    },

    // ──── NEW: Combinational Circuits ────
    {
        q: "A 4:1 MUX has how many select lines?",
        opts: ["1", "2", "3", "4"],
        ans: 1,
        exp: "A 2ⁿ:1 MUX needs n select lines. 4:1 → n=2 select lines (S₁, S₀).",
    },
    {
        q: "A 2-to-4 decoder with input AB = 10 will activate which output?",
        opts: ["Y₀", "Y₁", "Y₂", "Y₃"],
        ans: 2,
        exp: "AB = 10₂ = 2₁₀, so output Y₂ is activated. Decoder converts binary input to one-hot output.",
    },
    {
        q: "What is the output of a 2:1 MUX when S=0, I₀=1, I₁=0?",
        opts: ["0", "1", "Undefined", "Depends on clock"],
        ans: 1,
        exp: "When S=0, the MUX selects I₀. Since I₀=1, output Y=1. Formula: Y = S̄·I₀ + S·I₁ = 1·1 + 0·0 = 1.",
    },
    {
        q: "A priority encoder with inputs I₃=0, I₂=1, I₁=1, I₀=0 outputs:",
        opts: ["00", "01", "10", "11"],
        ans: 2,
        exp: "In a priority encoder, the highest active input wins. I₂ (position 2) is the highest, so output = 10₂ = 2.",
    },
    {
        q: "A DEMUX is functionally equivalent to a decoder with:",
        opts: ["No enable input", "An enable input", "A clock input", "Feedback"],
        ans: 1,
        exp: "A DEMUX routes one input to one of many outputs — identical to a decoder where the data input acts as an enable.",
    },

    // ──── NEW: Flip-Flops & Sequential Logic ────
    {
        q: "In an SR flip-flop, what happens when S=1 and R=1?",
        opts: ["Output is SET (Q=1)", "Output is RESET (Q=0)", "Output TOGGLES", "Invalid / Forbidden state"],
        ans: 3,
        exp: "S=R=1 is the invalid (forbidden) state in an SR flip-flop. It forces both Q and Q̄ to the same value, violating the complementary requirement.",
    },
    {
        q: "The characteristic equation of a D flip-flop is:",
        opts: ["Q(next) = D", "Q(next) = D·Q̄ + D̄·Q", "Q(next) = S + R̄·Q", "Q(next) = J·Q̄ + K̄·Q"],
        ans: 0,
        exp: "D flip-flop: Q(next) = D. The output simply copies the data input at each clock edge.",
    },
    {
        q: "A JK flip-flop with J=1 and K=1 will:",
        opts: ["Set to 1", "Reset to 0", "Hold current state", "Toggle its output"],
        ans: 3,
        exp: "J=K=1 causes the JK flip-flop to toggle: Q(next) = Q̄. This fixes the SR flip-flop's invalid state problem.",
    },
    {
        q: "Which flip-flop is most commonly used in registers and memory?",
        opts: ["SR flip-flop", "JK flip-flop", "D flip-flop", "T flip-flop"],
        ans: 2,
        exp: "The D flip-flop is the most widely used — it has no invalid states, and Q(next) = D makes it ideal for storing data.",
    },
    {
        q: "A 3-bit ripple counter can count from:",
        opts: ["0 to 3", "0 to 7", "0 to 8", "1 to 8"],
        ans: 1,
        exp: "An n-bit counter counts from 0 to 2ⁿ−1. For 3 bits: 0 to 2³−1 = 0 to 7.",
    },
];

export default questions;
