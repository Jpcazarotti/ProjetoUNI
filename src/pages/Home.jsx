import { MoveDown, MoveRight } from "lucide-react";
import { Mapa } from "../components/Mapa";
import { EventCard } from "../components/EventCard";
import { Link } from "react-router-dom";
import { useRef, useState } from "react";
import banner from "../assets/banner.jpg";
import bannerGuia from "../assets/banner_guia.jpg";
import bannerVest from "../assets/vestibular_banner.jpg";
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
    descricao:
      "Participe do Bootcamp de Desenvolvimento Web e Mobile e transforme sua carreira na área de tecnologia!",
    data: "25/08/2025 - 05/09/2025",
    local: "Laboratórios de Informática",
    imagem: boot,
    finalizado: false,
  },
  {
    id: 2,
    link: "https://oficial.unimar.br/eventos/tech-summit/",
    titulo: "Tech Summit",
    descricao:
      "Maior evento de tecnologia e inovação do interior de São Paulo.",
    data: "08/09/2025 - 12/09/2025",
    local: "Bloco 1 - Anfiteatro da Reitoria",
    imagem: tech,
    finalizado: false,
  },
  {
    id: 3,
    link: "https://oficial.unimar.br/vestibular/?_gl=1*n7wyn9*_gcl_aw*R0NMLjE3NTcwODQzMjQuQ2p3S0NBandsT3JGQmhCYUVpd0F3NGJZRGE3RTBFa19zYWJaV0xSNlhSZGl2bG1FNXE1LUx4SmpBcm5pS0J1eFpNSEQ1bFVyaXNhVjhCb0NURDhRQXZEX0J3RQ..*_gcl_au*MTYzODM3NDU0Mi4xNzU3MDgyMTcw*_ga*MzYyMjU1NTExLjE3NTcwODIxNzE.*_ga_BJYL5VF959*czE3NTcxODc1NTUkbzQkZzEkdDE3NTcxODc3NjUkajYwJGwwJGgyMTYyNTg0Mzc.*_ga_9KXXC35VJK*czE3NTcxODc1NTUkbzQkZzEkdDE3NTcxODc3NjUkajYwJGwwJGgw#inscricoes",
    titulo: "Vestibular Unimar 2026",
    descricao:
      "Inscreva-se para o Vestibular Unimar 2026 e garanta sua vaga na universidade que transforma vidas!",
    data: "19/10/2025",
    local: "Unimar - Universidade de Marília",
    imagem: bannerVest,
    finalizado: false,
  },
  {
    id: 4,
    titulo: "Grupo de Oração",
    descricao:
      "Venha participar do nosso Grupo de Oração, um espaço de fé, comunhão e espiritualidade aberto a todos os estudantes e colaboradores da Unimar.",
    data: "Toda quarta-feira das 18:10 às 19:00",
    local: "Unimar - Universidade de Marília",
    imagem: oracao,
    finalizado: false,
  },
  {
    id: 5,
    titulo: "Atividades na Fazenda",
    descricao:
      "Venha participar das atividades na Fazenda Experimental da Unimar. Uma oportunidade única de contato com a natureza e aprendizado prático.",
    data: "Sábado e domingo das 08:00 às 18:00",
    local: "Fazenda Unimar",
    imagem: fazenda,
    finalizado: false,
  },
  {
    id: 6,
    titulo: "Unimar Aberta",
    descricao:
      "Venha conhecer a Unimar durante essa semana. Uma oportunidade única para futuros estudantes e suas famílias.",
    data: "07/10/2025 - 10/10/2025",
    local: "Ginásio da Unimar",
    imagem: bannerGuia,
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
    finalizado: true,
  },
  {
    id: 8,
    link: "https://oficial.unimar.br/eventos/curso-live-cultura-e-historia-da-costa-rica/",
    titulo: "Costa Rica",
    descricao:
      "Projeto de internacionalização acadêmica que conta com apoio da Embaixada da República da Costa Rica no Brasil.",
    data: "18/05/2024",
    local: "Virtual",
    imagem: costa,
    finalizado: true,
  },
  {
    id: 9,
    link: "https://oficial.unimar.br/eventos/semana-academica-de-engenharias/",
    titulo: "Semana da Engenharia",
    descricao:
      "Evento com palestras, workshops e atividades voltadas para estudantes de engenharia.",
    data: "23/10/2023 - 27/10/2023",
    local: "Presencial",
    imagem: engenharia,
    finalizado: true,
  },
  {
    id: 10,
    link: "https://oficial.unimar.br/eventos/semana-academica-de-direito/",
    titulo: "Semana do Direito",
    descricao:
      "Celebre conosco os 35 anos da Constituição Federal na Semana Jurídica do Curso de Direito!",
    data: "16/10/2023 - 20/10/2023",
    local: "Bloco 1- Anfiteatro da Reitoria",
    imagem: direito,
    finalizado: true,
  },
  {
    id: 11,
    link: "https://oficial.unimar.br/eventos/hackathon-space-apps/",
    titulo: "Hackathon",
    descricao:
      "Os participantes serão desafiados com desafios de problemas locais e globais, exigindo habilidades das mais diversas áreas do conhecimento.",
    data: "07/10/2023 - 08/10/2023",
    local: "Unimar - Bloco 04",
    imagem: hack,
    finalizado: true,
  },
];

export default function Home() {
  const sliderRef = useRef(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const startDrag = (e) => {
    setIsDown(true);
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
  };
  const stopDrag = () => setIsDown(false);
  const onDrag = (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <main>
      <section>
        <div
          className="relative flex flex-col lg:flex-row px-6 md:px-10 py-8 lg:items-center justify-between text-white gap-8"
          style={{
            backgroundImage: `url(${banner})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/75"></div>

          <div className="relative flex flex-col z-10 text-left max-w-xl">
            <h1 className="ms-4 lg:ms-0 text-4xl lg:text-5xl font-semibold leading-snug lg:leading-normal">
              Conheça <br /> nosso campus
              <br /> através do mapa
            </h1>

            {/* Versão para desktop */}
            <div className="hidden lg:flex flex-row gap-18">
              <span className="text-5xl font-semibold leading-normal">
                ao lado
              </span>
              <MoveRight color="#ffffff" strokeWidth={1.75} size={78} />
            </div>

            {/* Versão para mobile */}
            <div className="flex gap-18 ms-4 lg:hidden">
              <span className="text-4xl font-semibold leading-snug">
                abaixo
              </span>
              <MoveDown
                color="#ffffff"
                strokeWidth={1.75}
                size={42}
                className="mt-2"
              />
            </div>
          </div>
          <div className="relative z-10 hidden lg:block w-full lg:w-[60%]">
            <Mapa />
          </div>
        </div>
        <div className="block lg:hidden px-6 py-6">
          <Mapa />
        </div>
      </section>

      <section className="px-6 py-3 mb:py-8 bg-cyan-300/22 lg:bg-transparent">
        <h1 className="text-2xl mb:text-3xl lg:text-4xl font-semibold ps-2 mb:ps-3 lg:ps-3.5">
          Nossos Eventos
        </h1>
        <hr className="border-1 border-gray-900/30 my-1 lg:hidden" />
        <p className="text-end text-lg font-semibold pe-2 mb:pb-1">
          <Link
            to="/eventos"
            className="text-blue-500 hover:text-blue-700 transition-colors"
          >
            Ver Mais
          </Link>
        </p>
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto px-4 cursor-grab select-none eventos-container"
          onMouseDown={startDrag}
          onMouseLeave={stopDrag}
          onMouseUp={stopDrag}
          onMouseMove={onDrag}
        >
          {eventos.map((evento) => (
            <div 
              key={evento.id}
              className="flex-shrink-0 w-[260px] md:w-[280px] max-h-[440px]">
              <EventCard
                link={evento.link}
                titulo={evento.titulo}
                descricao={evento.descricao}
                data={evento.data}
                local={evento.local}
                imagem={evento.imagem}
                finalizado={evento.finalizado}
                className="h-full"
              />
            </div>
          ))}
        </div>
      </section>

      <section
        className="relative w-full h-80 md:h-120 flex items-center justify-center bg-cover bg-center overflow-hidden mt-6"
        style={{ backgroundImage: `url(${bannerGuia})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 text-center px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Guia do Calouro
          </h2>
          <p className="text-white text-lg md:text-xl mb-8">
            Tudo que você precisa saber para começar sua jornada na Unimar!
          </p>
          <Link
            to="/guia"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold px-10 py-3 rounded-full transition-colors duration-300 shadow-lg"
          >
            Acessar Guia
          </Link>
        </div>
      </section>
    </main>
  );
}
