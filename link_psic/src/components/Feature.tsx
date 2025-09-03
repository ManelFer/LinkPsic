import { features } from "../data/feature";

export default function Features() {
  return (
    <div className="px-6 py-8">
      <div className="max-w-md mx-auto grid grid-cols-1 gap-4">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex items-center space-x-3 bg-white/60 backdrop-blur-sm rounded-lg p-4 border border-purple-100"
          >
            <div className="w-10 h-10 bg-[#9476C4]/10 rounded-full flex items-center justify-center">
              <feature.icon className="w-5 h-5 text-[#9476C4]" />
            </div>
            <span className="text-gray-700 font-medium">{feature.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
