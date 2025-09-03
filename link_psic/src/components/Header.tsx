import Image from "next/image";

interface HeaderProps {
  name?: string;
  role?: string;
  description?: string;
  imageSrc?: string;
}

export default function Header({
  name = "Dra. Laura Ferreira",
  role = "Psicóloga",
  description = "Cuidados psicológicos especializados para adolescentes e adultos em um ambiente acolhedor, empático e solidário.",
  imageSrc = "/perfil.JPG",
}: HeaderProps) {
  return (
    <header className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#9476C4] to-purple-600 opacity-10" />

      {/* Content */}
      <div className="relative px-6 py-12 text-center">
        <div className="w-28 h-28 mx-auto mb-6 bg-gradient-to-br from-[#9476C4] to-purple-600 rounded-full flex items-center justify-center shadow-lg overflow-hidden">
          <Image
            src={imageSrc}
            alt={`Foto de perfil de ${name}`}
            width={112}
            height={112}
            priority
            className="object-cover rounded-full"
          />
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
          {name}
        </h1>
        <p className="text-lg text-[#9476C4] font-medium mb-4">{role}</p>
        <p className="text-gray-600 max-w-md mx-auto leading-relaxed">
          {description}
        </p>
      </div>
    </header>
  );
}
