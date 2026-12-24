// ==========================================
// IMPORTS DES IMAGES TÉMOIGNAGES (src/assets)
// ==========================================
import t8 from "../assets/t8.jpeg";
import t9 from "../assets/t9.jpeg";
import t10 from "../assets/t10.jpeg";
import t11 from "../assets/t11.jpeg";
import t12 from "../assets/t12.jpeg";

// ==========================================
// IMPORTS DES OFFRES ÉTUDIANTS (src/assets)
// ==========================================

import m2 from "../assets/m2.jpeg";
import m3 from "../assets/m3.jpeg";
import m4 from "../assets/m4.jpeg";
import m5 from "../assets/m5.jpeg";
import m6 from "../assets/m6.jpeg";
import m7 from "../assets/m7.jpeg";

import m9 from "../assets/m9.jpeg";
import m11 from "../assets/m11.jpeg";

export const CONTENT = {
  // ========== 1. VIDÉOS PRINCIPALES ==========
  videos: {
    hero: {
      type: "file",
      src: "https://y3n7dbthol.ufs.sh/f/vk3uberxdYzbK5QZdnNwAWgrkqOMzTDRsodQUuBaV49n6hXC", // Lien Cloudinary de ta vidéo VSL compressée
      title: "Vidéo de présentation",
    },
    dailyOffer: {
      type: "file",
      src: "https://res.cloudinary.com/dnn2ptbgd/video/upload/v1791054625/offre_cowai0.mp4",
      title: "Exemple d'offre du jour",
    },
    strategy: {
      type: "file",
      src: "https://res.cloudinary.com/dnn2ptbgd/video/upload/v1796854400/Captions_B64B96_fx3klg.mp4",
      title: "Explication Stratégie",
    },
  },

  // ========== 2. TÉMOIGNAGES (Vidéos + Images archivées) ==========
  testimonials: [
    {
      id: "v1",
      type: "video-file",
      name: "Gauthier",
      country: "le Maroc",
      src: "https://res.cloudinary.com/dnn2ptbgd/video/upload/v1791054729/v1_oiugms.mp4",
      title: "Témoignage 1",
    },
    {
      id: "v2",
      type: "video-file",
      name: "Ashley",
      country: "le Bénin",
      src: "https://res.cloudinary.com/dnn2ptbgd/video/upload/v1796922958/WhatsApp_Video_2026-12-10_at_5.24.05_PM_olkhey.mp4",
      title: "Témoignage 2",
    },
    {
      id: "v3",
      type: "video-file",
      name: "Moise",
      country: "le Congo",
      src: "https://res.cloudinary.com/dnn2ptbgd/video/upload/v1791054732/v3_n32t6f.mp4",
      title: "Témoignage 3",
    },
    {
      id: "v4",
      type: "video-file",
      name: "Ange",
      country: "le Bénin",
      src: "https://res.cloudinary.com/dnn2ptbgd/video/upload/v1796922946/WhatsApp_Video_2026-12-10_at_5.54.04_PM_keckmi.mp4",
      title: "Témoignage 4",
    },
    {
      id: "v5",
      type: "video-file",
      name: "Josué",
      country: "le Togo",
      src: "https://res.cloudinary.com/dnn2ptbgd/video/upload/v1796923691/WhatsApp_Video_2026-12-10_at_1.22.25_PM_ty8p67.mp4",
      title: "Témoignage 5",
    },
    {
      id: "v6",
      type: "video-file",
      name: "Kristi",
      country: "le Bénin",
      src: "https://res.cloudinary.com/dnn2ptbgd/video/upload/v1791054744/v4_lcjzrd.mp4",
      title: "Témoignage 6",
    },
    {
      id: "v7",
      type: "video-file",
      src: "https://res.cloudinary.com/dnn2ptbgd/video/upload/v1796862746/v6_niiue6.mp4",
      title: "Témoignage 7",
    },
    {
      id: "v8",
      type: "video-file",
      name: "Guy",
      country: "le Togo",
      src: "https://res.cloudinary.com/dnn2ptbgd/video/upload/v1791054739/v5_stru8d.mp4",
      title: "Témoignage 8",
    },
    // Témoignages images 8 à 12 (conservés en réserve)
    // { id: "t8", type: "image", src: t8, title: "Témoignage 8" },
    // { id: "t9", type: "image", src: t9, title: "Témoignage 9" },
    // { id: "t10", type: "image", src: t10, title: "Témoignage 10" },
    // { id: "t11", type: "image", src: t11, title: "Témoignage 11" },
    // { id: "t12", type: "image", src: t12, title: "Témoignage 12" },
  ],

  // ========== 3. OFFRES VALIDÉES PAR MES ÉTUDIANTS ==========
  studentOffers: [
    // { id: "m1", type: "image", src: m1 },
    { id: "m2", type: "image", src: m2 },
    { id: "m3", type: "image", src: m3 },
    { id: "m4", type: "image", src: m4 },
    { id: "m5", type: "image", src: m5 },
    { id: "m6", type: "image", src: m6 },
    { id: "m7", type: "image", src: m7 },
    // { id: "m8", type: "image", src: m8 },
    { id: "m9", type: "image", src: m9 },
    // { id: "m10", type: "image", src: m10 },
    { id: "m11", type: "image", src: m11 },
  ],

  // ========== 4. PREUVES PERSONNELLES (10 CARDS) ==========
  // (Images placées dans public/proofs/ - conservées en réserve)
  // personalProofs: [
  //   { id: "p1", src: "/proofs/p1.jpeg" },
  //   { id: "p2", src: "/proofs/p2.jpeg" },
  //   { id: "p3", src: "/proofs/p3.jpeg" },
  //   { id: "p4", src: "/proofs/p4.jpeg" },
  //   { id: "p5", src: "/proofs/p5.jpeg" },
  //   { id: "p6", src: "/proofs/p6.jpg" },
  //   { id: "p7", src: "/proofs/p7.jpg" },
  //   { id: "p8", src: "/proofs/p8.jpeg" },
  //   { id: "p9", src: "/proofs/p9.jpeg" },
  //   { id: "p10", src: "/proofs/p10.jpeg" },
  // ],

  // ========== 5. FAQ ==========
  faq: [
    {
      question: "L'appel est-il payant ?",
      answer:
        "Non. L'appel de 30 minutes est gratuit et sans engagement. Tu poses tes questions, on t'explique le programme, et tu décides ensuite.",
    },
    {
      question: "Je n'ai aucune expérience, est-ce un problème ?",
      answer:
        "Non. Si tu sais écrire un message sur WhatsApp, tu as déjà la base. La formation part de zéro et te guide pas à pas.",
    },
    {
      question: "Est-ce que je dois apparaître à l'écran ?",
      answer:
        "Jamais. Tu écris, c'est tout. Personne n'a besoin de connaître ton visage.",
    },
    {
      question: "Combien de temps dois-je y consacrer ?",
      answer:
        "Une à deux heures par jour suffisent. Plus tu ouvres de conversations, plus tu avances vite.",
    },
    {
      question: "Combien puis-je gagner ?",
      answer:
        "Ici, on ne te promet pas de revenu magique. Un setter est souvent payé à la commission : ses revenus dépendent de son implication, de son niveau et de l'offre de l'entrepreneur. Ce que je te donne, c'est une méthode, de la pratique et des opportunités réelles.",
    },
    {
      question: "Avec quels entrepreneurs vais-je travailler ?",
      answer:
        "Tu n'as pas à chercher seul : je t'envoie chaque jour des offres d'entrepreneurs qui recrutent des setters. Tu postules, et je facilite la mise en relation jusqu'à ton premier contrat.",
    },
    {
      question: "Et si ça ne marche pas pour moi ?",
      answer:
        "Tu n'es pas lâché dans la nature. On regarde ensemble ce qui bloque, on corrige, et je reste avec toi. Et avant que tu paies quoi que ce soit, toutes les conditions te sont expliquées clairement pendant l'appel.",
    },
  ],
};