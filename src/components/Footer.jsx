import { Facebook, Instagram } from "lucide-react";
import logo from "../assets/logo.svg";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-4 mt-10">
      <div className="max-w-6xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between gap-5 lg:gap-8 font-light">
        <div className="flex flex-col gap-2 py-6">
          <img src={logo} alt="Logo Unimar" width={170} />
          <p className="">
            Avenida Hygino Muzzy Filho, 1001
            <br />
            Marília-SP, Cep 17.525–902
          </p>
          <p>Tel: +55 (14) 99849-2952 / +55 (14) 2105-4000</p>
          <p>
            Email:{" "}
            <a
              href="mailto:falecom@unimar.br"
              className="text-blue-500 underline"
            >
              falecom@unimar.br
            </a>
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 lg:py-6 justify-center md:justify-start">
          <a href="/" className="hover:text-blue-400 transition-colors">
            Home
          </a>
          <a href="/guia" className="hover:text-blue-400 transition-colors">
            Guia do Calouro
          </a>
          <a href="/eventos" className="hover:text-blue-400 transition-colors">
            Eventos
          </a>
        </div>

        <div className="flex gap-20 md:gap-4 py-6 justify-center items-start md:justify-end">
          <a
            href="https://www.instagram.com/unimaroficial/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500 transition-colors flex gap-2 items-center"
          >
            <Instagram
              size={20}
              color="#bd009a"
              strokeWidth={1.75}
              absoluteStrokeWidth
            />
            Instagram
          </a>
          <a
            href="https://www.facebook.com/universidadedemarilia/?locale=pt_BR"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition-colors flex gap-2 items-center"
          >
            <Facebook
              size={20}
              color="#1f16a2"
              strokeWidth={1.50}
              absoluteStrokeWidth
            />
            Facebook
          </a>
        </div>
      </div>

      <div className="mt-6 border-t border-gray-700"></div>

      <p className="text-gray-400 text-center mt-4">
        © 2025 Unimar. Todos os direitos reservados.
      </p>
    </footer>
  );
}
