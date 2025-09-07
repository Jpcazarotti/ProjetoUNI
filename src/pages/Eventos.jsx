import { EventCard } from "../components/EventCard";
import { useState } from "react";
import bannerVest from "../assets/vestibular_banner.jpg";
import banner_guia from "../assets/banner_guia.jpg";
import italiano from "../assets/eventos/italiano.jpg";
import costa from "../assets/eventos/costa.jpg";
import engenharia from "../assets/eventos/engenharia.jpg";
import direito from "../assets/eventos/direito.jpg";
import hack from "../assets/eventos/hack.jpg";
import boot from "../assets/eventos/boot.jpg";
import tech from "../assets/eventos/tech.jpg";
import oracao from "../assets/eventos/oracao.png";
import fazenda from "../assets/eventos/fazenda.jpg";

const eventos = [
  {
    id: 1,
    link: "https://www.instagram.com/p/DL9tUyQs4zs/",
    titulo: "Bootcamp",
    descricao: "Participe do Bootcamp de Desenvolvimento Web e Mobile e transforme sua carreira na área de tecnologia!",
    data: "25/08/2025 - 05/09/2025",
    local: "Laboratórios de Informática",
    imagem: boot,
    categoria: "Cursos Livres",
    finalizado: false,
  },
  {
    id: 2,
    link: "https://oficial.unimar.br/eventos/tech-summit/",
    titulo: "Tech Summit",
    descricao: "Maior evento de tecnologia e inovação do interior de São Paulo.",
    data: "08/09/2025 - 12/09/2025",
    local: "Bloco 1 - Anfiteatro da Reitoria",
    imagem: tech,
    categoria: "Semanas Acadêmicas",
    finalizado: false,
  },
  {
    id: 3,
    link: "https://oficial.unimar.br/vestibular/?_gl=1*n7wyn9*_gcl_aw*R0NMLjE3NTcwODQzMjQuQ2p3S0NBandsT3JGQmhCYUVpd0F3NGJZRGE3RTBFa19zYWJaV0xSNlhSZGl2bG1FNXE1LUx4SmpBcm5pS0J1eFpNSEQ1bFVyaXNhVjhCb0NURDhRQXZEX0J3RQ..*_gcl_au*MTYzODM3NDU0Mi4xNzU3MDgyMTcw*_ga*MzYyMjU1NTExLjE3NTcwODIxNzE.*_ga_BJYL5VF959*czE3NTcxODc1NTUkbzQkZzEkdDE3NTcxODc3NjUkajYwJGwwJGgyMTYyNTg0Mzc.*_ga_9KXXC35VJK*czE3NTcxODc1NTUkbzQkZzEkdDE3NTcxODc3NjUkajYwJGwwJGgw#inscricoes",
    titulo: "Vestibular Unimar 2026",
    descricao: "Inscreva-se para o Vestibular Unimar 2026 e garanta sua vaga na universidade que transforma vidas!",
    data: "19/10/2025",
    local: "Unimar - Universidade de Marília",
    imagem: bannerVest,
    categoria: "Vestibular",
    finalizado: false,
  },
  {
    id: 4,
  titulo: "Grupo de Oração",
    descricao: "Venha participar do nosso Grupo de Oração, um espaço de fé, comunhão e espiritualidade aberto a todos os estudantes e colaboradores da Unimar.",
    data: "Toda quarta-feira das 18:10 às 19:00",
    local: "Unimar - Universidade de Marília",
    imagem: oracao,
    categoria: "Outros",
    finalizado: false,
  },
  {
    id: 5,
  titulo: "Atividades na Fazenda",
    descricao: "Venha participar das atividades na Fazenda Experimental da Unimar. Uma oportunidade única de contato com a natureza e aprendizado prático.",
    data: "Sábado e domingo das 08:00 às 18:00",
    local: "Fazenda Unimar",
    imagem: fazenda,
    categoria: "Outros",
    finalizado: false,
  },
  {
    id: 6,
  titulo: "Unimar Aberta",
    descricao: "Venha conhecer a Unimar durante essa semana. Uma oportunidade única para futuros estudantes e suas famílias.",
    data: "07/10/2025 - 10/10/2025",
    local: "Ginásio da Unimar",
    imagem: banner_guia,
    categoria: "Outros",
    finalizado: false,
  },
  {
    id: 7,
    link: "https://oficial.unimar.br/eventos/curso-de-italiano-2025/",
    titulo: "Curso de Italiano",
    descricao:
      "Curso em parceria da Unimar com o Consulado Geral da Itália em São Paulo, com outorga e validação do Sistema della Formazione Italiana nel Mondo.",
    data: "04/02/2025",
    local: "Presencial e Virtual",
    imagem: italiano,
    categoria: "Cursos Livres",
    finalizado: true,
  },
  {
    id: 8,
    link: "https://oficial.unimar.br/eventos/curso-live-cultura-e-historia-da-costa-rica/",
    titulo: "Costa Rica",
    descricao: "Projeto de internacionalização acadêmica que conta com apoio da Embaixada da República da Costa Rica no Brasil.",
    data: "18/05/2024",
    local: "Virtual",
    imagem: costa,
    categoria: "Cursos Livres",
    finalizado: true,
  },
  {
    id: 9,
    link: "https://oficial.unimar.br/eventos/semana-academica-de-engenharias/",
    titulo: "Semana da Engenharia",
    descricao: "Evento com palestras, workshops e atividades voltadas para estudantes de engenharia.",
    data: "23/10/2023 - 27/10/2023",
    local: "Presencial",
    imagem: engenharia,
    categoria: "Semanas Acadêmicas",
    finalizado: true,
  },
  {
    id: 10,
    link: "https://oficial.unimar.br/eventos/semana-academica-de-direito/",
    titulo: "Semana do Direito",
    descricao: "Celebre conosco os 35 anos da Constituição Federal na Semana Jurídica do Curso de Direito!",
    data: "16/10/2023 - 20/10/2023",
    local: "Bloco 1- Anfiteatro da Reitoria",
    imagem: direito,
    categoria: "Semanas Acadêmicas",
    finalizado: true,
  },
  {
    id: 11,
    link: "https://oficial.unimar.br/eventos/hackathon-space-apps/",
    titulo: "Hackathon",
    descricao: "Os participantes serão desafiados com desafios de problemas locais e globais, exigindo habilidades das mais diversas áreas do conhecimento.",
    data: "07/10/2023 - 08/10/2023",
    local: "Unimar - Bloco 04",
    imagem: hack,
    categoria: "Cursos Livres",
    finalizado: true,
  },
];

export default function Eventos() {
  const [categariaSelecionada, setCategoriaSelecionada] = useState("Todos");

  const eventosFiltrados =
    categariaSelecionada === "Todos"
      ? eventos
      : eventos.filter((e) => e.categoria === categariaSelecionada);

  return (
    <main>
      <section className="relative h-80 md:h-140 lg:h-[800px]">
        <a
          href="https://oficial.unimar.br/vestibular/?_gl=1*n7wyn9*_gcl_aw*R0NMLjE3NTcwODQzMjQuQ2p3S0NBandsT3JGQmhCYUVpd0F3NGJZRGE3RTBFa19zYWJaV0xSNlhSZGl2bG1FNXE1LUx4SmpBcm5pS0J1eFpNSEQ1bFVyaXNhVjhCb0NURDhRQXZEX0J3RQ..*_gcl_au*MTYzODM3NDU0Mi4xNzU3MDgyMTcw*_ga*MzYyMjU1NTExLjE3NTcwODIxNzE.*_ga_BJYL5VF959*czE3NTcxODc1NTUkbzQkZzEkdDE3NTcxODc3NjUkajYwJGwwJGgyMTYyNTg0Mzc.*_ga_9KXXC35VJK*czE3NTcxODc1NTUkbzQkZzEkdDE3NTcxODc3NjUkajYwJGwwJGgw#inscricoes"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url(${bannerVest})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-black/15"></div>
          </div>
        </a>
      </section>

      <section className="px-6 py-8">
        <div className="flex gap-4 mb-6">
          {["Todos", "Vestibular", "Semanas Acadêmicas", "Cursos Livres", "Outros"].map(
            (cat) => (
              <button
                key={cat}
                onClick={() => setCategoriaSelecionada(cat)}
                className={`px-2 mb:px-4 lg:px-4 py-2 rounded ${
                  categariaSelecionada === cat
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300/80 hover:text-black"
                }`}
              >
                {cat}
              </button>
            )
          )}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {eventosFiltrados.map((evento) => (
            <EventCard
              key={evento.id}
              link={evento.link}
              titulo={evento.titulo}
              descricao={evento.descricao}
              data={evento.data}
              local={evento.local}
              imagem={evento.imagem}
              finalizado={evento.finalizado}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
