import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const blocos = [
  {
    id: 1,
    nome: "Bloco 1 - Anfiteatro",
    descricao: "Auditório principal para palestras e eventos.",
    lat: -22.235052922234633,  
    lng: -49.96964508666086,
  },
  {
    id: 2,
    nome: "Bloco 2 - Direito",
    descricao: "Bloco de Direito e salas de aula.",
    lat: -22.235081513247337,
    lng: -49.96882813534805,
  },
  {
    id: 3,
    nome: "Cantina 1",
    descricao: "Um lanche rápido no campus e também lugar de encontro para os estudantes.",
    lat: -22.235542503469027,
    lng: -49.96896322461435,
  },
  {
    id: 4,
    nome: "Bloco 3 - Odontologia e Psicologia",
    descricao: "Bloco de Odontologia e Psicologia.",
    lat: -22.23592057429466,
    lng: -49.969236781592,
  },
  {
    id: 5,
    nome: "Bloco 6 - Biblioteca Unimar",
    descricao: "Aqui encontramos nossa biblioteca e também ao lado temos a CEJUSC no mesmo bloco.",
    lat: -22.23577707030453,
    lng: -49.967578992187335,
  },
  {
    id: 6,
    nome: "Bloco 4 - Arquitetura e Tecnologia da Informação",
    descricao: "Bloco de Arquitetura e Tecnologia da Informação.",
    lat: -22.236055318622068,
    lng: -49.96784626103335,
  },
  {
    id: 7,
    nome: "Bloco 5 - Tecnologia da Informação",
    descricao: "Bloco de Tecnologia da Informação e também temos o NIEEMP(Núcleo Interdisciplinar de Estágio e Empregabilidade).",
    lat: -22.236429588778282,
    lng: -49.968112469889554,
  },
  {
    id: 8,
    nome: "Piscina Unimar",
    descricao: "Piscina Olimpica do Campus.",
    lat: -22.23622063812749, 
    lng: -49.96619587482353,
  },
  {
    id: 9,
    nome: "Ginásio de Esportes",
    descricao: "Ginásio de esportes para atividades físicas e eventos em geral. Geralmente a Unimar Aberta ocorre aqui!",
    lat: -22.23656121641571,  
    lng: -49.9665220914132,
  },
  {
    id: 10,
    nome: "Quadras",
    descricao: "Quadras de esportes ao ar livre.",
    lat: -22.23683157178777, 
    lng: -49.967030382386376,
  },
  {
    id: 11,
    nome: "Cantina 2",
    descricao: "Cantina principal do Campus, onde os estudantes se reúnem para refeições e socialização.",
    lat: -22.237341149924973, 
    lng: -49.9662514060439,
  },
  {
    id: 12,
    nome: "Clínica de Fisioterapia",
    descricao: "Temos nossa Clinica de Fisioterapia e também aqui se encontra a academia do Campus.",
    lat: -22.23684912731334, 
    lng: -49.965672411001485,
  },
  {
    id: 13,
    nome: "Campo de Futebol",
    descricao: "Um campo de futebol para atividades esportivas e eventos, como interclasses.",
    lat: -22.23717261737744, 
    lng: -49.965102061547725,
  },
  {
    id: 14,
    nome: "Bloco 8 - Veterinária",
    descricao: "Bloco de Veterinária. Também escontramos a NuAp(Núcleo de Apoio Psicopedagógico) neste bloco.",
    lat: -22.237845977109966, 
    lng: -49.964637713029084,
  },
  {
    id: 15,
    nome: "Hospital Veterinário",
    descricao: "Hospital Veterinário para atendimento e cuidados com os animais.",
    lat: -22.23833195614965, 
    lng: -49.96406068333891,
  },
  {
    id: 16,
    nome: "Bloco 9(anexo)",
    descricao: "Reúne vários setores administrativos da universidade, como o DAE(Departamento de Apoio ao Estudante).",
    lat: -22.237793330222583, 
    lng: -49.96625299031467,
  },
  {
    id: 17,
    nome: "Bloco 11 - Publicidade e Propaganda",
    descricao: "Bloco do curso de Publicidade e Propaganda.",
    lat: -22.23823675230254, 
    lng: -49.96526810242125,
  },
  {
    id: 18,
    nome: "HOSPITAL ONCOLÓGICO UNIMAR - UNIQUIMIO",
    descricao: "Hospital Oncológico da Unimar, especializado no tratamento do câncer.",
    lat: -22.238367905551865, 
    lng: -49.96698314058514,
  },
  {
    id: 19,
    nome: "Projeto Amor de Criança",
    descricao: "Projeto social voltado para o apoio e desenvolvimento de crianças.",
    lat: -22.239705136136795, 
    lng: -49.962108926195285,
  },
];

export function Mapa() {
  return (
    <MapContainer
      center={[-22.236664649959497, -49.96660472682019]}
      zoom={17}
      className="w-full max-w-[1200px] min-h-[320px] md:min-h-[500px] rounded-2xl shadow-lg"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      {blocos.map((bloco) => (
        <Marker key={bloco.id} position={[bloco.lat, bloco.lng]}>
          <Popup>
            <h2 className="text-base font-bold">{bloco.nome}</h2>
            <p className="text-sm">{bloco.descricao}</p>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
