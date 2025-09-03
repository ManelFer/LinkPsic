export default function Decorative() {
  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
      <div className="absolute top-20 right-10 w-32 h-32 bg-[#9476C4]/5 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-purple-300/5 rounded-full blur-xl"></div>
    </div>
  );
}
