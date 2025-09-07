import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export function ContatoAccordion({ titulo, bloco, text, telefone, email }) {
  const [aberto, setAberto] = useState(false);

  return (
    <div className="w-full overflow-hidden max-w-[900px] mb-4">
      <button
        className={`w-full text-left px-4 py-2 flex items-center border border-gray-300 rounded-4xl shadow-sm text-gray-800 text-lg font-light ${
          aberto ? "bg-cyan-600/25" : "bg-gray-100 hover:bg-gray-200"
        }`}
        onClick={() => setAberto(!aberto)}
      >
        <span className="mr-2">
          {aberto ? (
            <ChevronUp size={35} color="#0072BC" strokeWidth={1.5} />
          ) : (
            <ChevronDown size={35} color="#0072BC" strokeWidth={1.5} />
          )}
        </span>
        {titulo}
      </button>

      <div
        className={`transition-all duration-500 ease-in-out overflow-hidden bg-white text-black font-light text-lg px-4 ${
          aberto ? "max-h-96 py-3" : "max-h-0 py-0"
        }`}
      >
        <p>{bloco}</p>
        <p>{text}</p>
        <p>{telefone}</p>
        <p>
          <a href={`mailto:${email}`} className="text-blue-500 underline">
            {email}
          </a>
        </p>
      </div>
    </div>
  );
}
