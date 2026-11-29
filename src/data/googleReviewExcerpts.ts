export type GoogleReviewExcerpt = {
  author: string;
  /** Mese ricavato dalla data relativa mostrata da Google ("6 giorni fa", "1 mese fa"...) il giorno della rilevazione. */
  date: string;
  event: string;
  rating: number;
  excerpt: string;
};

/**
 * Estratti di recensioni pubbliche della scheda Google Maps di ZAK Eventi, rilevati il 29 novembre 2026.
 * Testi abbreviati con "..." senza modificarne il senso; nomi del personale omessi su richiesta.
 * Mostrati quando le recensioni live di Google Places non sono configurate.
 */
export const googleReviewExcerptsUpdatedAt = "29 novembre 2026";

export const googleReviewExcerpts: GoogleReviewExcerpt[] = [
  {
    author: "Luisa Anna Alterio",
    date: "novembre 2026",
    event: "50° compleanno",
    rating: 5,
    excerpt:
      "Fin da subito ho trovato una disponibilità, una gentilezza e una cortesia davvero rare... Abbiamo mangiato benissimo, tutti gli ospiti sono stati soddisfatti e si sono divertiti... Una nota assolutamente positiva sul rapporto qualità-prezzo, che a nostro parere è tra i migliori della zona.",
  },
  {
    author: "Luisa Votola",
    date: "novembre 2026",
    event: "40° compleanno",
    rating: 5,
    excerpt:
      "Ho scelto Zak Eventi per i miei 40 anni e sono felicissima. È un locale bellissimo e versatile: ho ricreato uno stile anni '90 e mi hanno lasciato totale libertà di personalizzazione... DJ e fotografo eccezionali... cibo ottimo e super abbondante, un buffet dei dolci ricchissimo, una torta eccezionale.",
  },
  {
    author: "Giorgia Miraglia",
    date: "ottobre 2026",
    event: "30° compleanno",
    rating: 5,
    excerpt:
      "Dal primo momento che sono andata a chiedere un preventivo tutti molto accoglienti, mi hanno seguito passo passo su tutta l'organizzazione della festa... Tutti professionali, gentili, accoglienti, pietanze fresche e di ottima qualità.",
  },
  {
    author: "Anna Papa",
    date: "maggio 2026",
    event: "Diciottesimo",
    rating: 5,
    excerpt:
      "È stato tutto perfetto: l'organizzazione, l'accoglienza e soprattutto il cibo, buonissimo dall'antipasto al dolce... I ragazzi e noi genitori ci siamo trovati benissimo. Grazie davvero per aver reso la festa indimenticabile.",
  },
];
