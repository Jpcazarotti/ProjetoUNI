import { useState } from "react";
import { Eye, Rocket, Star } from "lucide-react";
import { EventCard } from "../components/EventCard";
import { Mapa } from "../components/Mapa";
import { ContatoAccordion } from "../components/ContatoAccordion";import bannerGuia from "../assets/banner_guia.jpg";
import bannerVest from "../assets/vestibular_banner.jpg";
import oracao from "../assets/eventos/oracao.png";
import fazenda from "../assets/eventos/fazenda.jpg";


export default function Guia() {
  const [activeSection, setActiveSection] = useState("Geral");

  const eventos = [
    {
        id: 1,
        link: "https://oficial.unimar.br/vestibular/?_gl=1*n7wyn9*_gcl_aw*R0NMLjE3NTcwODQzMjQuQ2p3S0NBandsT3JGQmhCYUVpd0F3NGJZRGE3RTBFa19zYWJaV0xSNlhSZGl2bG1FNXE1LUx4SmpBcm5pS0J1eFpNSEQ1bFVyaXNhVjhCb0NURDhRQXZEX0J3RQ..*_gcl_au*MTYzODM3NDU0Mi4xNzU3MDgyMTcw*_ga*MzYyMjU1NTExLjE3NTcwODIxNzE.*_ga_BJYL5VF959*czE3NTcxODc1NTUkbzQkZzEkdDE3NTcxODc3NjUkajYwJGwwJGgyMTYyNTg0Mzc.*_ga_9KXXC35VJK*czE3NTcxODc1NTUkbzQkZzEkdDE3NTcxODc3NjUkajYwJGwwJGgw#inscricoes",
        titulo: "Vestibular Unimar 2026",
        descricao: "Inscreva-se para o Vestibular Unimar 2026 e garanta sua vaga na universidade que transforma vidas!",
        data: "19/10/2025",
        local: "Unimar - Universidade de Marília",
        imagem: bannerVest,
        categoria: "Vestibular",
      },
    {
        id: 2,
      titulo: "Grupo de Oração",
        descricao: "Venha participar do nosso Grupo de Oração, um espaço de fé, comunhão e espiritualidade aberto a todos os estudantes e colaboradores da Unimar.",
        data: "Toda quarta-feira das 18:10 às 19:00",
        local: "Unimar - Universidade de Marília",
        imagem: oracao,
        categoria: "Outros",
      },
    {
        id: 3,
      titulo: "Atividades na Fazenda",
        descricao: "Venha participar das atividades na Fazenda Experimental da Unimar. Uma oportunidade única de contato com a natureza e aprendizado prático.",
        data: "Sábado e domingo das 08:00 às 18:00",
        local: "Fazenda Unimar",
        imagem: fazenda,
        categoria: "Outros",
      },
      {
        id: 4,
      titulo: "Unimar Aberta",
        descricao: "Venha conhecer a Unimar durante essa semana. Uma oportunidade única para futuros estudantes e suas famílias.",
        data: "07/10/2025 - 10/10/2025",
        local: "Ginásio da Unimar",
        imagem: bannerGuia,
        categoria: "Outros",
      },
  ];

  const contatos = [
    {
      id: 1,
      titulo: "Assessoria de Imprensa",
      bloco: "Bloco 9 (anexo)",
      text: "Horário: De segunda a sexta-feira das 8h às 18h.",
      telefone: "(14) 2105-4007",
      email: "imprensa@unimar.br",
    },
    {
      id: 2,
      titulo: "Comunicação e Relacionamento",
      bloco: "Bloco 9 (anexo)",
      text: "Horário: De segunda a sexta-feira das 8h às 21h30.",
      telefone: "(14) 2105-4096-4061",
      email: "falecom@unimar.br",
    },
    {
      id: 3,
      titulo: "Departamento de Apoio aos Estudantes",
      bloco: "Bloco 9 (anexo)",
      text: "Horário: De segunda a sexta-feira das 8h às 22h.",
      telefone: "(14) 2105-4094 | (14) 2105-4165 | (14) 2105-4163",
      email: "dae@unimar.br",
    },
    {
      id: 4,
      titulo: "Departamento de Cobrança",
      bloco: "Bloco 9 (anexo)",
      text: "Horário: De segunda a sexta-feira das 8h às 22h.",
      telefone: "(14) 2105-4176 | (14) 2105-4186 | (14) 2105-4162",
      email: "cobranca@unimar.br",
    },
    {
      id: 5,
      titulo: "Ouvidoria",
      text: "Horário: De segunda a sexta-feira das 8h às 18h",
      telefone: "(14) 2105-4108",
      email: "ouvidoria@unimar.br",
    },
    {
      id: 6,
      titulo: "Pró-Reitoria de Graduação",
      bloco: "Bloco 1",
      text: "Horário: De segunda a sexta-feira das 8h às 22h",
      telefone: "14) 2105-4196",
      email: "prograd.zilda@unimar.br",
    },
    {
      id: 7,
      titulo: "Pró-Reitoria de Pós-Graduação",
      bloco: "Bloco 2",
      text: "Horário: De segunda a sábado das 8h às 18h",
      telefone: "(14) 2105-4099",
      email: "propos@unimar.br",
    },
    {
      id: 8,
      titulo: "Secretaria Acadêmica",
      bloco: "Bloco 9 (anexo)",
      text: "Horário: De segunda a sexta-feira das 8h às 22h.",
      telefone: "(14) 2105-4047 | (14) 2105-4158 | (14) 2105-4164",
      email: "secgeral@unimar.br",
    },
  ];

  const conteudo = {
    Geral: (
      <>
        <h2 className="text-3xl font-bold mb-4 text-cyan-900">História</h2>
        <p className="text-gray-900 text-lg mt-1">
          A Universidade de Marília (Unimar) tem mais de 65 anos dedicados à
          formação de profissionais altamente qualificados para atuar no mercado
          de trabalho.
        </p>
        <p className="text-gray-900 text-lg mt-1">
          Com cursos de Graduação e Pós-Graduação nas modalidades presencial e a
          distância, a Universidade está no grupo de excelência do Ministério da
          Educação (MEC) e é considerada um importante centro gerador e
          transmissor de conhecimentos a várias gerações.
        </p>
        <p className="text-gray-900 text-lg mt-1">
          Em seu Campus na cidade de Marília, a UNIMAR possui laboratórios de
          alta tecnologia e importantes cenários de aprendizado como o Hospital
          Beneficente Unimar, Hospital Veterinário, Núcleo de Apoio Fiscal
          (NAF), Centro Judiciário de Solução de Conflitos e Cidadania (Cejusc),
          Farmácia Industrial, Escritório Modelo de Arquitetura, Clínica de
          Psicologia, entre outros.
        </p>{" "}
        <p className="text-gray-900 text-lg mt-1">
          Fundamentais na formação acadêmica, os docentes da UNIMAR são mestres
          e doutores em suas áreas e possuem carreira sólida no mercado. O
          contato diário entre acadêmico e professor irá potencializar as
          qualidades e habilidades do futuro profissional alavancando sua
          carreira.
        </p>
        <div className="flex flex-col md:flex-row py-8 gap-6">
          <div className="flex flex-col gap-2 p-2 md:px-4">
            <div className="flex flex-row items-center gap-2">
              <Eye size={40} color="#0072BC" />
              <p className="text-2xl font-semibold text-[#0072BC]">Missão</p>
            </div>
            <p className="text-gray-900 text-lg mt-1">
              Formar profissionais éticos, competentes e comprometidos com a
              cultura e solidariedade.
            </p>
          </div>
          <div className="flex flex-col gap-2 p-2 md:px-4 border-t-2 md:border-t-0 md:border-l-2 border-gray-300">
            <div className="flex flex-row items-center gap-2">
              <Rocket size={40} color="#0072BC" />
              <p className="text-2xl font-semibold text-[#0072BC]">Visão</p>
            </div>
            <p className="text-gray-900 text-lg mt-1">
              Ser referência nacional em ensino superior, reconhecida pela
              excelência no ensino, pesquisa e extensão.
            </p>
          </div>
          <div className="flex flex-col gap-2 p-2 md:px-4 border-t-2 md:border-t-0 md:border-l-2 border-gray-300">
            <div className="flex flex-row items-center gap-2">
              <Star size={40} color="#0072BC" />
              <p className="text-2xl font-semibold text-[#0072BC]">Valores</p>
            </div>
            <p className="text-gray-900 text-lg mt-1">
              Respeito, qualidade, comprometimento, inovação, ética,
              responsabilidade social, sustentabilidade e confiabilidade.
            </p>
          </div>
        </div>
      </>
    ),
    Calendário: (
      <>
        <h2 className="text-3xl font-bold mb-4 text-cyan-900">
          Calendário Acadêmico 2025
        </h2>
        <table className="w-full border-separate border border-gray-300 rounded-lg">
          <thead className="bg-gray-300">
            <tr>
              <th className="border border-gray-400 px-4 py-2 rounded-tl-lg text-left">
                Data
              </th>
              <th className="border border-gray-400 px-4 py-2 rounded-tr-lg text-left">
                Evento
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white">
              <td className="border border-gray-400 px-4 py-2">05/02</td>
              <td className="border border-gray-400 px-4 py-2">
                Início do semestre letivo
              </td>
            </tr>
            <tr className="bg-gray-200/50">
              <td className="border border-gray-400 px-4 py-2">12 a 16/02</td>
              <td className="border border-gray-400 px-4 py-2">
                Semana do Calouro
              </td>
            </tr>
            <tr className="bg-white">
              <td className="border border-gray-400 px-4 py-2">20/03</td>
              <td className="border border-gray-400 px-4 py-2">
                Último dia para matrícula e ajustes
              </td>
            </tr>
            <tr className="bg-gray-200/50">
              <td className="border border-gray-400 px-4 py-2">10 a 15/04</td>
              <td className="border border-gray-400 px-4 py-2">
                Provas do 1º bimestre
              </td>
            </tr>
            <tr className="bg-white">
              <td className="border border-gray-400 px-4 py-2">01/05</td>
              <td className="border border-gray-400 px-4 py-2">
                Feriado – Dia do Trabalho
              </td>
            </tr>
            <tr className="bg-gray-200/50">
              <td className="border border-gray-400 px-4 py-2">20 a 27/07</td>
              <td className="border border-gray-400 px-4 py-2">
                Recesso de julho
              </td>
            </tr>
            <tr className="bg-white">
              <td className="border border-gray-400 px-4 py-2">10 a 15/09</td>
              <td className="border border-gray-400 px-4 py-2">
                Provas do 2º bimestre
              </td>
            </tr>
            <tr className="bg-gray-200/50">
              <td className="border border-gray-400 px-4 py-2">12/10</td>
              <td className="border border-gray-400 px-4 py-2">
                Feriado – Dia de Nossa Senhora Aparecida
              </td>
            </tr>
            <tr className="bg-white">
              <td className="border border-gray-400 px-4 py-2">05 a 10/12</td>
              <td className="border border-gray-400 px-4 py-2">
                Provas finais
              </td>
            </tr>
            <tr className="bg-gray-200/50">
              <td className="border border-gray-400 px-4 py-2 rounded-bl-lg">
                15/12
              </td>
              <td className="border border-gray-400 px-4 py-2 rounded-br-lg">
                Encerramento do semestre
              </td>
            </tr>
          </tbody>
        </table>
      </>
    ),
    Eventos: (
      <>
        <h2 className="text-3xl font-bold mb-4 text-cyan-900">
          Eventos Importantes
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 w-full">
          {eventos.map((evento) => (
            <EventCard
              key={evento.id}
              link={evento.link}
              titulo={evento.titulo}
              descricao={evento.descricao}
              data={evento.data}
              local={evento.local}
              imagem={evento.imagem}
            />
          ))}
        </div>
      </>
    ),
    Mapa: (
      <>
        <h2 className="text-3xl font-bold mb-4 text-cyan-900">
          Mapa do Campus
        </h2>
        <div className="w-full justify-center">
          <Mapa />
        </div>
      </>
    ),
    Contatos: (
      <>
        <div className="flex flex-col items-center space-y-2">
          {contatos.map((contato) => (
            <ContatoAccordion
              key={contato.id}
              titulo={contato.titulo}
              bloco={contato.bloco}
              text={contato.text}
              telefone={contato.telefone}
              email={contato.email}
            />
          ))}
        </div>
      </>
    ),
  };

  return (
    <main>
      <section className="relative h-75 md:h-140 ">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url(${bannerGuia})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/65 flex items-center justify-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white text-center">
              Guia do Calouro
            </h1>
          </div>
        </div>
      </section>

      <section>
        <div className="flex gap-2 py-4 px-4 mb:gap-4 mb:px-6 lg:gap-4 lg:px-6">
          {["Geral", "Calendário", "Eventos", "Mapa", "Contatos"].map((sec) => (
            <button
              key={sec}
              onClick={() => setActiveSection(sec)}
              className={`w-full px-4 py-2 rounded transition ${
                activeSection === sec
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300/80 hover:text-black"
              }`}
            >
              {sec}
            </button>
          ))}
        </div>
      </section>

      <section className="px-4 md:px-13 lg:px-30 xl:px-40 py-8">
        {conteudo[activeSection]}
      </section>
    </main>
  );
}
