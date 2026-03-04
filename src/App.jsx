import { useState, useCallback } from "react";
import Hero from "./components/layout/Hero";
import Navbar from "./components/layout/Navbar";
import BitsAndBytes from "./components/sections/BitsAndBytes";
import NumberSystems from "./components/sections/NumberSystems";
import Converter from "./components/sections/Converter";
import LogicGates from "./components/sections/LogicGates";
import BooleanAlgebra from "./components/sections/BooleanAlgebra";
import Encoding from "./components/sections/Encoding";
import BinaryArithmetic from "./components/sections/BinaryArithmetic";
import Combinational from "./components/sections/Combinational";
import FlipFlops from "./components/sections/FlipFlops";
import Quiz from "./components/sections/Quiz";

const sections = {
  bits: BitsAndBytes,
  numbers: NumberSystems,
  converter: Converter,
  gates: LogicGates,
  boolean: BooleanAlgebra,
  encoding: Encoding,
  arithmetic: BinaryArithmetic,
  combinational: Combinational,
  flipflops: FlipFlops,
  quiz: Quiz,
};

export default function App() {
  const [activeTab, setActiveTab] = useState("bits");

  const handleTabChange = useCallback((tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const ActiveSection = sections[activeTab];

  return (
    <>
      <Hero />
      <Navbar activeTab={activeTab} onTabChange={handleTabChange} />
      <ActiveSection key={activeTab} />
    </>
  );
}
