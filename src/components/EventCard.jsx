export function EventCard({
  link,
  titulo,
  descricao,
  data,
  local,
  imagem,
  finalizado,
}) {
  return (
    <a href={link} target="_blank" rel="noopener noreferrer">
      <div className=" relative bg-white rounded-2xl shadow-lg overflow-hidden w-full min-w-[220px] lg:min-w-[235px] max-w-sm md:max-w-md lg:max-w-lg mb-2">
        <img
          src={imagem}
          alt={`Imagem sobre ${titulo}`}
          className={`w-full h-30 md:h-40 lg:h-45 object-cover ${
            finalizado ? "opacity-60" : ""
          }`}
        />

        <div className=" p-4 flex flex-col justify-between min-h-[250px]">
          <div>
            <h2 className="text-xl font-bold mb-2">{titulo}</h2>
            <p className="text-gray-700 mb-4">{descricao}</p>
          </div>

          <div className="mt-auto">
            <p className="text-gray-500 text-sm">{data}</p>
            <p className="text-gray-500 text-sm">{local}</p>
          </div>
        </div>

        {finalizado && (
          <div className="absolute inset-0 bg-black/60 flex justify-center">
            <span className="text-white text-3xl font-semibold mt-20">
              Finalizado
            </span>
          </div>
        )}
      </div>
    </a>
  );
}
