import Button from "../components/ui/Button";
import VideoPlayer from "../components/ui/VideoPlayer";
import SmartVideoPlayer from "../components/ui/SmartVideoPlayer";
import FaqItem from "../components/ui/FaqItem";
import TypeWriter from "../components/ui/TypeWriter";
import { CONTENT } from "../config/content";
import {
  EyeOff,
  UserX,
  Smartphone,
  Banknote,
  Check,
  Video,
  ImageIcon,
} from "lucide-react";

export default function Home() {
  const testimonials = CONTENT?.testimonials || [];
  const studentOffers = CONTENT?.studentOffers || [];
  const faqList = CONTENT?.faq || [];

  // Déclenchement de l'événement Contact pour Meta Pixel
  const handleCtaClick = () => {
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", "Contact");
    }
  };

  return (
    <main className="w-full bg-[#06070c] text-[#eef1f8] overflow-hidden">
      {/* =========================================================
          1. HERO + VSL (AVEC FOND LUMINEUX ROUGE GAUCHE & BLEU DROITE)
         ========================================================= */}
      <section className="relative pt-12 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-5 text-center overflow-hidden">
        {/* === LUMIÈRE FOND ROUGE / MAGENTA À GAUCHE === */}
        <div
          className="absolute top-[-5%] left-[-15%] sm:left-[-10%] w-[420px] sm:w-[650px] h-[420px] sm:h-[650px] rounded-full pointer-events-none select-none blur-[110px] sm:blur-[140px] opacity-70"
          style={{
            background:
              "radial-gradient(circle, rgba(217, 4, 41, 0.38) 0%, rgba(142, 14, 85, 0.22) 45%, transparent 70%)",
          }}
        />

        {/* === LUMIÈRE FOND BLEU ÉLECTRIQUE / NUIT À DROITE === */}
        <div
          className="absolute top-[-5%] right-[-15%] sm:right-[-10%] w-[450px] sm:w-[700px] h-[450px] sm:h-[700px] rounded-full pointer-events-none select-none blur-[110px] sm:blur-[140px] opacity-75"
          style={{
            background:
              "radial-gradient(circle, rgba(0, 107, 179, 0.45) 0%, rgba(13, 71, 161, 0.25) 45%, transparent 70%)",
          }}
        />

        {/* CONTENU DU HERO */}
        <div className="max-w-[780px] mx-auto relative z-10">
          {/* KICKER PILULE */}
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#0c1322]/80 border border-[#1f2f4a] text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#22d3ee] mb-6 sm:mb-8 shadow-sm">
            TU CHERCHES UNE VRAIE COMPÉTENCE, PAS UNE PROMESSE DE PLUS ?
          </div>

          {/* TITRE H1 AVEC TYPEWRITER */}
          <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-black tracking-tight leading-[1.18] mb-6 sm:mb-8">
            <span className="block text-white mb-1">
              Avant de fermer cette page,
            </span>
            <TypeWriter
              text="donne-moi quelques minutes."
              className="grad inline-block"
              speed={38}
            />
          </h1>

          {/* SOUS-TITRE */}
          <p className="text-base sm:text-lg text-[#9aa3b8] max-w-[640px] mx-auto mb-8 sm:mb-10 leading-relaxed font-normal">
            Découvre le métier que des entrepreneurs recherchent, et que tu peux
            apprendre avec{" "}
            <strong className="text-white font-bold">
              ton téléphone et tes messages
            </strong>
            . Sans produit à fabriquer. Sans public à convaincre. Sans jamais
            montrer ton visage.
          </p>

          <p className="text-lg sm:text-xl font-bold text-[#ff3d8b] mb-8">
            Regarde jusqu'au bout : cette vidéo a été faite pour toi
          </p>

          {/* VSL PLAYER */}
          <div className="card-box overflow-hidden mb-10 border-[#1f2536] shadow-2xl">
            <VideoPlayer
              src={CONTENT?.videos?.hero?.src || ""}
              title="Présentation H-T Setting School"
              priority={true}
            />
          </div>

          {/* CADRE INTRO */}
          <div className="card-box p-6 sm:p-7 mb-10 border-[#1f2536] bg-[#0d1018]/90 text-left backdrop-blur-sm">
            <p className="text-sm sm:text-base text-[#9aa3b8] leading-relaxed">
              Peut-être que tu as déjà payé une formation qui{" "}
              <strong className="text-[#ff3d8b] font-bold">
                n'a rien changé
              </strong>
              . Peut-être que tu as cessé de croire à toutes ces « opportunités
              » qui défilent sur ton écran. Et peut-être qu'au fond, une petite
              voix te répète que ce n'est pas fait pour quelqu'un comme toi.
            </p>
            <p className="text-sm sm:text-base text-[#22d3ee] font-bold mt-3">
              Cette voix se trompe.
            </p>
          </div>

          {/* BOUTON + 2 TEXTES AVEC CHECK VERT */}
          <div className="flex flex-col items-center justify-center">
            <Button to="/appel-strategique" onClick={handleCtaClick}>
              Je réserve mon appel
            </Button>
            <div className="flex items-center justify-center gap-4 sm:gap-6 mt-4 text-xs sm:text-sm font-semibold text-[#9aa3b8]">
              <span className="flex items-center gap-1.5">
                <Check
                  size={16}
                  className="text-[#22c55e] shrink-0"
                  strokeWidth={2.5}
                />
                30 minutes
              </span>
              <span className="flex items-center gap-1.5">
                <Check
                  size={16}
                  className="text-[#22c55e] shrink-0"
                  strokeWidth={2.5}
                />
                Sans engagement
              </span>
            </div>
          </div>

          {/* 3 STATS EN CARTES */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-[720px] mx-auto mt-12 pt-8 border-t border-[#1f2536]">
            {/* Carte 1 */}
            <div className="card-box p-4 sm:p-5 bg-[#0d1018] border-[#1f2536] text-center flex flex-col justify-center items-center">
              <div className="text-2xl sm:text-3xl font-black text-white">
                1 métier
              </div>
              <div className="text-xs sm:text-sm text-[#9aa3b8] mt-1.5 leading-snug">
                À apprendre de A à Z, même si tu pars de zéro
              </div>
            </div>

            {/* Carte 2 */}
            <div className="card-box p-4 sm:p-5 bg-[#0d1018] border-[#1f2536] text-center flex flex-col justify-center items-center">
              <div className="text-2xl sm:text-3xl font-black text-[#eef1f8]">
                1 téléphone
              </div>
              <div className="text-xs sm:text-sm text-[#9aa3b8] mt-1.5 leading-snug">
                Et une connexion internet : voilà ton matériel
              </div>
            </div>

            {/* Carte 3 */}
            <div className="card-box p-4 sm:p-5 bg-[#0d1018] border-[#1f2536] text-center flex flex-col justify-center items-center">
              <div className="text-2xl sm:text-3xl font-black text-white">
                30min
              </div>
              <div className="text-xs sm:text-sm text-[#9aa3b8] mt-1.5 leading-snug">
                D'appel gratuit, sans engagement
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. LE DM SETTING
         ========================================================= */}
      <section className="py-16 sm:py-24 px-4 sm:px-5 bg-[#0d1018] border-t border-[#1f2536]">
        <div className="max-w-[760px] mx-auto text-center">
          <div className="kicker">Le DM Setting, c'est quoi ?</div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.25] mb-6 sm:mb-8">
            <span className="grad">
              Tu transformes de simples messages en vrais rendez-vous
              commerciaux.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#9aa3b8] max-w-[640px] mx-auto mb-12 sm:mb-14 leading-relaxed font-medium">
            Chaque jour, des entrepreneurs reçoivent des messages de personnes
            intéressées par leur offre, sur Instagram, TikTok ou WhatsApp. Ils
            n'ont pas le temps de tous leur répondre et perdent des ventes.{" "}
            <span className="font-bold text-white">Le setter, c'est toi :</span>{" "}
            tu discutes avec ces personnes, tu comprends ce qu'elles cherchent
            et tu les guides jusqu'à l'achat. À chaque vente, tu touches une
            commission.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 text-left mb-12">
            <div className="card-box p-6 sm:p-7 bg-[#111521]">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#5a8bff] mb-4">
                <EyeOff size={20} />
              </div>
              <h3 className="font-bold text-base sm:text-lg mb-2 text-white">
                Ton visage reste privé
              </h3>
              <p className="text-sm sm:text-base text-[#9aa3b8] leading-relaxed">
                Tout se passe par écrit, dans les messages privés. Personne n'a
                besoin de te voir.
              </p>
            </div>

            <div className="card-box p-6 sm:p-7 bg-[#111521]">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#22d3ee] mb-4">
                <UserX size={20} />
              </div>
              <h3 className="font-bold text-base sm:text-lg mb-2 text-white">
                Aucun abonné nécessaire
              </h3>
              <p className="text-sm sm:text-base text-[#9aa3b8] leading-relaxed">
                Pas de compte à faire grossir, pas de danse, pas de mise en
                scène.
              </p>
            </div>

            <div className="card-box p-6 sm:p-7 bg-[#111521]">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#22c55e] mb-4">
                <Smartphone size={20} />
              </div>
              <h3 className="font-bold text-base sm:text-lg mb-2 text-white">
                Un simple téléphone suffit
              </h3>
              <p className="text-sm sm:text-base text-[#9aa3b8] leading-relaxed">
                Un accès internet, et tu peux apprendre et pratiquer depuis chez
                toi. Pas de local, pas de stock, pas de matériel coûteux.
              </p>
            </div>

            <div className="card-box p-6 sm:p-7 bg-[#111521]">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#ff3d8b] mb-4">
                <Banknote size={20} />
              </div>
              <h3 className="font-bold text-base sm:text-lg mb-2 text-white">
                Rien à fabriquer
              </h3>
              <p className="text-sm sm:text-base text-[#9aa3b8] leading-relaxed">
                Tu travailles pour des entrepreneurs qui ont déjà une offre. Ton
                talent, c'est la conversation.
              </p>
            </div>
          </div>

          {/* RENDU AVEC BORDURE BLEUE */}
          <div className="max-w-[640px] mx-auto text-left space-y-5 text-sm sm:text-base text-[#9aa3b8] leading-relaxed">
            <div className="border-l-2 border-[#2563eb] pl-4 sm:pl-5 py-0.5">
              <p>
                Imagine ce moment : une personne t'écrit, et tu sais exactement
                quoi lui répondre. Tu poses la bonne question, elle te fait
                confiance, le rendez-vous est pris. Et tu te dis :{" "}
                <span className="text-white font-bold">
                  « Ça, c'est moi qui l'ai fait. »
                </span>
              </p>
            </div>

            <p>
              Ce moment n'est pas réservé aux autres. Moi aussi, je suis parti
              de très bas, sans argent et sans réponses. C'est en découvrant le
              Setting que mes premières commissions sont arrivées. Aujourd'hui,
              je travaille avec plusieurs entrepreneurs grâce à cette seule
              compétence.
            </p>

            <p>
              <span className="text-white font-bold">
                Ce qu'on te demande :
              </span>{" "}
              suivre les étapes, poser tes questions, venir aux appels. Le
              reste, on le construit ensemble.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. TÉMOIGNAGES VIDÉOS
         ========================================================= */}
      <section className="py-16 sm:py-24 px-3 sm:px-5 border-t border-[#1f2536]">
        <div className="max-w-[880px] mx-auto text-center">
          <div className="kicker">Témoignages</div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.25] mb-6 sm:mb-8">
            Ils ont commencé
            <span className="text-2xl sm:text-4xl font-black text-[#5a8bff]">
              {" "}
              exactement là où tu es
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#9aa3b8] max-w-[580px] mx-auto mb-10 sm:mb-14 leading-relaxed font-medium">
            Je pourrais te parler de cette formation pendant des heures. Je
            préfère laisser la parole à ceux qui l'ont suivie. Chaque parcours
            est différent : le tien dépendra de ton travail.
          </p>

          {/* Grille Témoignages */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-4 md:gap-6 mb-12 sm:mb-14 text-left items-start">
            {testimonials.map((item, index) => {
              const isVideo =
                item?.type === "video-file" ||
                item?.src?.match(/\.(mp4|mov|webm)/i);

              if (isVideo) {
                if (item?.src) {
                  return (
                    <div
                      key={item?.id || index}
                      className="w-full rounded-xl sm:rounded-2xl overflow-hidden bg-black border border-[#1f2536] shadow-lg"
                    >
                      <SmartVideoPlayer
                        src={item.src}
                        title={item.title}
                        name={item.name}
                        country={item.country}
                      />
                    </div>
                  );
                }
                return (
                  <div
                    key={item?.id || index}
                    className="card-box bg-[#111521]/60 border-dashed border-[#1f2536] rounded-xl sm:rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center text-center min-h-[160px] sm:min-h-[220px]"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/5 flex items-center justify-center text-[#9aa3b8] mb-2 sm:mb-3">
                      <Video size={18} />
                    </div>
                    <span className="text-[10px] sm:text-xs text-[#6b7590]">
                      Prochainement disponible
                    </span>
                  </div>
                );
              }

              return (
                <div
                  key={item?.id || index}
                  className="w-full rounded-xl sm:rounded-2xl overflow-hidden bg-[#111521] border border-[#1f2536] shadow-lg group"
                >
                  {item?.src ? (
                    <img
                      src={item.src}
                      alt={item.title || "Témoignage"}
                      className="w-full h-auto block group-hover:scale-[1.02] transition-transform duration-300"
                      loading="lazy"
                    />
                  ) : (
                    <div className="p-4 sm:p-8 flex flex-col items-center justify-center text-center bg-[#0d1018]/50 min-h-[140px] sm:min-h-[180px]">
                      <ImageIcon
                        size={20}
                        className="text-[#9aa3b8] mb-2 opacity-60"
                      />
                      <span className="text-[10px] sm:text-xs text-[#9aa3b8]/70 font-mono">
                        [Image en attente]
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* OFFRES ÉTUDIANTS / CAPTURES WHATSAPP */}
          <div className="mb-12">
            <h3 className="text-xl sm:text-2xl font-black text-white mb-8 leading-snug">
              <span className="text-[#38bdf8]">
                ILS SIGNENT AVEC DES ENTREPRENEURS EUROPÉENS :
              </span>{" "}
              Découvre un aperçu des contrats et des opportunités
              professionnelles décrochés par mes étudiants.
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 text-left items-start">
              {studentOffers.map((offer, i) => (
                <div
                  key={offer?.id || i}
                  className="w-full rounded-xl sm:rounded-none overflow-hidden bg-[#111521] border border-[#1f2536] shadow-md group"
                >
                  {offer?.src ? (
                    <img
                      src={offer.src}
                      alt={offer.title || `mission_${i + 1}`}
                      className="w-full h-auto block rounded-none group-hover:scale-[1.02] transition-transform duration-300"
                      loading="lazy"
                    />
                  ) : (
                    <div className="p-4 flex flex-col items-center justify-center text-center min-h-[140px]">
                      <ImageIcon
                        size={20}
                        className="text-[#9aa3b8] mb-2 opacity-50"
                      />
                      <span className="text-xs font-mono text-[#9aa3b8]/60">
                        Mission #{i + 1}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <Button to="/appel-strategique" onClick={handleCtaClick}>
              Je veux apprendre ce métier
            </Button>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. COMMENT ÇA SE PASSE
         ========================================================= */}
      <section className="py-16 sm:py-24 px-4 sm:px-5 bg-[#0d1018] border-t border-[#1f2536]">
        <div className="max-w-[760px] mx-auto text-center">
          <div className="kicker">Comment ça se passe</div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.25] mb-6 sm:mb-8">
            Tu n'es jamais{" "}
            <span className="text-[#5a8bff]">seul face à ton téléphone.</span>
          </h2>

          <div className="space-y-4 text-left max-w-[620px] mx-auto mb-14">
            {/* Étape 1 */}
            <div className="card-box p-6 flex gap-4 items-start bg-[#111521]">
              <div className="w-8 h-8 rounded-full bg-[#5a8bff] text-white font-black text-sm flex items-center justify-center shrink-0 mt-0.5">
                1
              </div>
              <div>
                <h3 className="font-bold text-base sm:text-lg mb-1.5 text-white">
                  Tu réserves ton appel de 30 minutes
                </h3>
                <p className="text-sm sm:text-base text-[#9aa3b8] leading-relaxed">
                  Tu poses toutes tes questions, même celles qui te gênent. Tu
                  décides seulement après, tranquillement.
                </p>
              </div>
            </div>

            {/* Étape 2 */}
            <div className="card-box relative overflow-hidden group bg-[#111521] p-6">
              <div className="text-5xl font-black text-white/5 absolute -right-2 -top-2 select-none">
                02
              </div>
              <div className="w-8 h-8 rounded-full bg-[#5a8bff] text-white font-black text-sm flex items-center justify-center mb-4">
                2
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                Tu apprends, puis tu passes à l'action
              </h3>

              <p className="text-sm sm:text-base font-bold text-[#38bdf8] mb-3 leading-snug">
                La théorie t'ouvre la porte. C'est la pratique qui fait de toi
                un setter.
              </p>

              <p className="text-sm sm:text-base text-[#9aa3b8] leading-relaxed">
                Dès la 2e semaine, tu appliques directement nos méthodes de
                prospection et nos scripts sur le terrain. Tu n'improvises pas :
                tu sais quoi écrire, à qui, et pourquoi.
              </p>
            </div>

            {/* Étape 3 */}
            <div className="card-box p-6 flex gap-4 items-start bg-[#111521]">
              <div className="w-8 h-8 rounded-full bg-[#5a8bff] text-white font-black text-sm flex items-center justify-center shrink-0 mt-0.5">
                3
              </div>
              <div>
                <h3 className="font-bold text-base sm:text-lg mb-1.5 text-white">
                  Tu te fais la main en stage
                </h3>
                <p className="text-sm sm:text-base text-[#9aa3b8] leading-relaxed">
                  Grâce aux stages d'expérimentation de l'académie, tu te
                  confrontes à de vraies conversations. Tu testes, tu corriges,
                  tu progresses. Et le jour où tu postules chez un entrepreneur,
                  tu n'arrives pas les mains vides : tu as déjà pratiqué.
                </p>
              </div>
            </div>

            {/* Étape 4 */}
            <div className="card-box p-6 flex gap-4 items-start bg-[#111521]">
              <div className="w-8 h-8 rounded-full bg-[#5a8bff] text-white font-black text-sm flex items-center justify-center shrink-0 mt-0.5">
                4
              </div>
              <div>
                <h3 className="font-bold text-base sm:text-lg mb-1.5 text-white">
                  Tu reçois des offres chaque jour
                </h3>
                <p className="text-sm sm:text-base text-[#9aa3b8] leading-relaxed">
                  Je t'envoie chaque jour des offres d'entrepreneurs qui
                  cherchent des setters. Tu n'as qu'à postuler. Je t'accompagne
                  jusqu'à la{" "}
                  <span className="font-bold text-white">
                    signature de ton premier contrat.
                  </span>
                </p>
              </div>
            </div>
          </div>

          <h3 className="font-bold text-base sm:text-lg mb-4 text-white">
            Voici un aperçu des offres que tu recevras
          </h3>
          <div className="card-box overflow-hidden w-full max-w-[320px] min-[400px]:max-w-[360px] sm:max-w-[420px] mx-auto shadow-2xl rounded-2xl">
            <SmartVideoPlayer
              src="https://res.cloudinary.com/dnn2ptbgd/video/upload/v1791054625/offre_cowai0.mp4"
              title="Les offres"
            />
          </div>
        </div>
      </section>

      {/* =========================================================
          5. SI TU RESTES IMMOBILE
         ========================================================= */}
      <section className="py-16 sm:py-24 px-4 sm:px-5 bg-[#0d1018] border-t border-[#1f2536]">
        <div className="max-w-[760px] mx-auto text-center">
          {/* Pill Kicker Rose/Magenta */}
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#240e1b] border border-[#ff3d8b]/40 text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#ff3d8b] mb-6 sm:mb-8 shadow-sm">
            SI TU RESTES IMMOBILE
          </div>

          {/* Titre Principal */}
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white mb-6 sm:mb-8 text-center">
            Ce soir, tu vas peut-être te dire : «{" "}
            <span className="text-[#38bdf8]">
              Je regarderai ça plus tard. »
            </span>
          </h2>

          <div className="space-y-6 text-left max-w-[640px] mx-auto text-sm sm:text-base text-[#9aa3b8] leading-relaxed">
            <p>
              Tu vas fermer cette page, ouvrir TikTok, laisser filer une heure,
              puis une autre. Demain, ce sera déjà flou. Dans une semaine, il
              n'en restera rien. Et dans six mois, tu tomberas sur une autre
              vidéo comme celle-ci, avec la même boule au ventre, et la même
              vie.
            </p>

            {/* Citation centrale en italique */}
            <div className="my-8 sm:my-10 text-center px-2">
              <p className="font-bold italic text-white text-base sm:text-xl md:text-2xl leading-snug">
                « Attendre ressemble à de la sagesse. Souvent, c'est juste de la
                peur qui a trouvé un joli prétexte. »
              </p>
            </div>

            <p>
              Il y a une fatigue dont on parle peu. Celle d'essayer une chose,
              puis une autre, d'y croire à chaque fois, et d'avoir l'impression
              de toujours revenir au point de départ.
            </p>

            <p>
              <span className="font-bold text-white">
                Cette fatigue-là, je la connais. Ce n'est pas de la paresse.
              </span>{" "}
              C'est ce qu'on ressent quand on veut vraiment avancer et que rien
              ne s'ouvre.
            </p>

            <p>
              Et puis il y a ceux qui t'ont déjà fait du mal : la formation
              payée puis le silence, le groupe géant où tu n'étais qu'un numéro,
              ceux qui posent devant des voitures louées.{" "}
              <span className="font-bold text-white">
                Ils gagnent quand tu cesses de croire. Ne les laisse pas décider
                à ta place.
              </span>
            </p>

            {/* Encadré Sombre Citation Finale */}
            <div className="bg-[#0b0f19] border border-[#1b2234] rounded-2xl p-6 sm:p-8 text-center max-w-2xl mx-auto shadow-lg">
              <p className="text-sm sm:text-base text-[#9aa3b8] leading-relaxed">
                Personne ne se sent jamais prêt. Ceux qui avancent n'ont pas
                moins peur que toi.{" "}
                <span className="font-bold text-white">
                  Ils ont juste fini par trouver l'immobilité plus lourde à
                  porter que le risque d'essayer.
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          6. DEUX CHEMINS DEVANT TOI
         ========================================================= */}
      <section className="py-16 sm:py-24 px-4 sm:px-5 border-t border-[#1f2536]">
        <div className="max-w-[760px] mx-auto text-center">
          {/* Pill Kicker Cyan */}
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#002b36]/60 border border-[#00c6d7]/40 text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#00c6d7] mb-6 shadow-sm">
            DEUX CHEMINS DEVANT TOI
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white mb-3">
            Si tu es arrivé jusqu'ici,{" "}
            <span className="text-[#38bdf8]">
              quelque chose en toi refuse de s'éteindre.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#9aa3b8] max-w-[580px] mx-auto mb-10 sm:mb-12 leading-relaxed font-normal">
            Alors regarde honnêtement. Il n'y a que deux chemins.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 text-left max-w-[640px] mx-auto mb-10">
            {/* Carte 1 */}
            <div className="card-box p-6 sm:p-7 bg-[#111521] border-[#1f2536] space-y-3">
              <div className="w-3 h-3 rounded-full bg-[#6b7590] mb-2"></div>
              <h3 className="font-bold text-base sm:text-lg text-white">
                Le premier : tout laisser comme avant
              </h3>
              <p className="text-sm sm:text-base text-[#9aa3b8] leading-relaxed">
                Tu fermes cette page. Tu te promets d'y repenser, et tu
                continues de vivre comme hier : à attendre une réponse, un
                contact, un coup de chance.
              </p>
              <p className="text-sm sm:text-base text-[#9aa3b8] leading-relaxed pt-1">
                Et demain ressemble à aujourd'hui. Pas parce que tu n'en es pas
                capable, mais parce que rien n'a changé autour de toi.
              </p>
            </div>

            {/* Carte 2 */}
            <div className="card-box p-6 sm:p-7 bg-[#0d1424] border-[#2563eb]/60 space-y-3 shadow-[0_0_25px_rgba(37,99,235,0.18)]">
              <div className="w-3 h-3 rounded-full bg-[#38bdf8] mb-2 shadow-[0_0_8px_#38bdf8]"></div>
              <h3 className="font-bold text-base sm:text-lg text-white">
                Le second : faire ce petit pas
              </h3>
              <p className="text-sm sm:text-base text-[#d3daea] leading-relaxed">
                Tu décides que tu mérites au moins de savoir. Tu réserves un
                appel de 30 minutes. Tu poses toutes tes questions, même celles
                qui te gênent.
              </p>
              <p className="text-sm sm:text-base text-[#d3daea] leading-relaxed pt-1">
                Et si tu continues, tu construis une vraie compétence : écouter,
                poser les bonnes questions, créer la confiance par message. Un
                savoir-faire que personne ne pourra te reprendre.
              </p>
            </div>
          </div>

          <div className="max-w-[640px] mx-auto text-sm sm:text-base text-[#9aa3b8] leading-relaxed mb-8 text-left sm:text-center">
            <p>
              Pour commencer,{" "}
              <span className="text-white font-bold">
                tu n'as rien à payer.
              </span>{" "}
              Tu réserves un appel de 30 minutes, on t'explique tout, et c'est
              seuément après que tu décides, tranquillement. Une demi-heure pour
              te faire ta propre idée, ou six mois de plus à rester dans le
              doute.
            </p>
          </div>

          <div className="flex justify-center">
            <Button to="/appel-strategique" onClick={handleCtaClick}>
              Je choisis de faire le pas
            </Button>
          </div>
        </div>
      </section>

      {/* =========================================================
          7. FAQ
         ========================================================= */}
      <section className="py-16 sm:py-24 px-4 sm:px-5 border-t border-[#1f2536]">
        <div className="max-w-[720px] mx-auto">
          <div className="text-center mb-12 sm:mb-14">
            <div className="kicker">Les Questions que tu te poses</div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.25]">
              Questions fréquentes
            </h2>
          </div>

          <div className="space-y-3">
            {faqList.map((item, i) => (
              <FaqItem
                key={i}
                question={item?.question}
                answer={item?.answer}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          8. CTA FINAL
         ========================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-5 text-center relative border-t border-[#1f2536]">
        <div className="max-w-[720px] mx-auto relative z-10 space-y-6">
          <p className="text-xl sm:text-2xl uppercase tracking-wider font-bold text-white mx-auto leading-relaxed">
            Dans 3 à 4 mois, tu pourras te dire « J'ai essayé », ou te demander
            encore ce qui serait arrivé.
          </p>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#22d3ee]">
            Choisis d'essayer.
          </h2>

          <div className="pt-4 flex flex-col items-center justify-center">
            <Button to="/appel-strategique" onClick={handleCtaClick}>
              Je réserve mon appel
            </Button>
            <div className="flex items-center justify-center gap-4 sm:gap-6 mt-4 text-xs sm:text-sm font-semibold text-[#9aa3b8]">
              <span className="flex items-center gap-1.5">
                <Check
                  size={16}
                  className="text-[#22c55e] shrink-0"
                  strokeWidth={2.5}
                />
                30 minutes
              </span>
              <span className="flex items-center gap-1.5">
                <Check
                  size={16}
                  className="text-[#22c55e] shrink-0"
                  strokeWidth={2.5}
                />
                Sans engagement
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
