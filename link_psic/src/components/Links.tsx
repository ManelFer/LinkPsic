import { links } from "../data/links";

export default function Links() {
  return (
    <div className="px-6 pb-12">
      <div className="max-w-md mx-auto space-y-4">
        {links.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`block w-full p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-lg ${
              link.primary
                ? "bg-[#9476C4] border-[#9476C4] text-white hover:bg-purple-600 hover:border-purple-600"
                : "bg-white border-purple-200 text-gray-800 hover:border-[#9476C4] hover:bg-purple-50"
            }`}
          >
            <div className="flex items-center space-x-4">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  link.primary ? "bg-white/20" : "bg-[#9476C4]/10"
                }`}
              >
                <link.icon
                  className={`w-6 h-6 ${
                    link.primary ? "text-white" : "text-[#9476C4]"
                  }`}
                />
              </div>
              <div className="flex-1">
                <h3
                  className={`font-semibold text-lg ${
                    link.primary ? "text-white" : "text-gray-800"
                  }`}
                >
                  {link.title}
                </h3>
                <p
                  className={`text-sm ${
                    link.primary ? "text-purple-100" : "text-gray-500"
                  }`}
                >
                  {link.subtitle}
                </p>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
