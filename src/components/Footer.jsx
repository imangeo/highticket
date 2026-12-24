export default function Footer() {
  return (
    <div className="bg-[#06070c] pt-10 px-3 sm:px-6">
      <footer className="bg-[#0d1018] border-t border-x border-[#1f2536] w-full max-w-[1300px] mx-auto text-white py-8 sm:py-10 px-6 sm:px-10 rounded-tl-3xl rounded-tr-3xl overflow-hidden relative text-center">
        {/* Glow discret d'ambiance */}
        <div className="absolute inset-x-0 bottom-0 mx-auto w-full max-w-md h-20 bg-[rgb(0,107,179)]/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-2xl mx-auto relative z-10 flex flex-col items-center justify-center gap-2.5">
          <p className="text-xs sm:text-sm font-semibold text-[#9aa3b8]">
            © 2026 H-T Setting School. Tous droits réservés.
          </p>
          <p className="text-xs sm:text-sm text-[#6b7590] leading-relaxed max-w-xl">
            La première académie francophone dédiée à former et connecter les
            meilleurs DM Setters aux entrepreneurs à fort impact.
          </p>
        </div>
      </footer>
    </div>
  );
}
