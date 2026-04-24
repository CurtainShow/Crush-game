export type Category =
  | "complicite"
  | "tension"
  | "intime"
  | "defi"
  | "regle"
  | "ose"
  | "defi_ose";

export interface CardTemplate {
  cat: Category;
  tpl: string;
}

export interface Card {
  cat: Category;
  text: string;
  who: string;
}

export const categoryMeta: Record<
  Category,
  { label: string; color: string; bg: string }
> = {
  complicite: { label: "Complicité", color: "#7B9FFF", bg: "rgba(123,159,255,0.12)" },
  tension: { label: "Tension", color: "#FF7B9F", bg: "rgba(255,123,159,0.12)" },
  intime: { label: "Intime", color: "#7BFFD4", bg: "rgba(123,255,212,0.12)" },
  defi: { label: "Défi", color: "#FFD07B", bg: "rgba(255,208,123,0.12)" },
  regle: { label: "Règle", color: "#BEBEBE", bg: "rgba(190,190,190,0.08)" },
  ose: { label: "Osé", color: "#FF5577", bg: "rgba(255,85,119,0.12)" },
  defi_ose: { label: "Défi osé", color: "#FF5577", bg: "rgba(255,85,119,0.12)" },
};

export const standardCategories: Category[] = [
  "complicite",
  "tension",
  "intime",
  "defi",
  "regle",
];

export const oseCategories: Category[] = ["ose", "defi_ose"];

export const templates: Record<Category, string[]> = {
  complicite: [
    "{P}, c'est quoi le dernier truc qui t'a fait rire aux larmes ?",
    "{P}, si on partait en road trip demain, tu emmènes {O} où ?",
    "{P}, c'est quoi ta comfort movie ?",
    "{P}, tu préfères un dimanche grasse mat' ou petit-dej en terrasse ?",
    "{P}, c'est quoi le truc le plus random qui te rend heureux/heureuse ?",
    "{P}, si tu pouvais maîtriser un talent du jour au lendemain ?",
    "{P}, t'es plutôt texto de 3 pages ou vocal de 4 minutes ?",
    "{P}, c'est quoi la musique que t'écoutes en boucle en ce moment ?",
    "{P}, si ta vie était un film, ce serait quel genre ?",
    "{P}, c'est quoi ton guilty pleasure que t'assumes pas ?",
    "{P}, c'est quoi le plat que tu pourrais manger tous les jours ?",
  ],
  tension: [
    "{P}, c'est quoi la première chose que tu as remarquée chez {O} ?",
    "{P}, tu penses que le feeling se voit tout de suite ou ça vient avec le temps ?",
    "{P}, c'est quoi un détail chez quelqu'un qui te fait craquer ?",
    "{P}, tu préfères qu'on te drague directement ou subtilement ?",
    "{P}, c'est quoi le meilleur compliment qu'on t'ait jamais fait ?",
    "{P}, tu crois au coup de foudre ?",
    "{P}, c'est quoi le truc le plus romantique qu'on ait fait pour toi ?",
    "{P}, décris cette soirée avec {O} en un mot.",
    "{P}, tu penses qu'on peut deviner la personnalité de {O} à sa playlist ?",
    "{P}, c'est quoi ton love language principal ?",
  ],
  intime: [
    "{P}, c'est quoi le truc que tu cherches vraiment chez quelqu'un ?",
    "{P}, t'as déjà laissé passer quelqu'un que tu regrettes ?",
    "{P}, c'est quoi le moment où tu t'es senti(e) le plus vulnérable ?",
    "{P}, quel truc les gens comprennent mal chez toi au premier abord ?",
    "{P}, si tu pouvais changer une chose dans ta façon d'aimer ?",
    "{P}, c'est quoi ta plus grande insécurité en relation ?",
    "{P}, tu te sens plus à l'aise à donner ou recevoir de l'affection ?",
    "{P}, c'est quoi le signe que tu commences à vraiment accrocher ?",
    "{P}, est-ce qu'il y a un sujet que t'aimerais aborder avec {O} ?",
    "{P}, c'est quoi ta définition d'une connexion réussie ?",
  ],
  defi: [
    "{P} et {O} : regardez-vous dans les yeux 30 secondes. Celui qui rigole boit.",
    "{P}, envoie à {O} un morceau qui te fait penser à cette soirée.",
    "{P}, dis un truc à {O} que tu n'oserais pas dire sobre.",
    "{P}, décris {O} en 3 mots. Sois honnête.",
    "{P}, montre à {O} la dernière personne que t'as stalkée sur Insta.",
    "{P}, fais un compliment sincère à {O}, sans parler de physique.",
    "{P}, raconte un souvenir d'enfance en 30 sec. {O} pose une question.",
    "{P} et {O} : devinez le signe astro de l'autre. Celui qui se trompe boit.",
  ],
  regle: [
    "Règle : à chaque fois que {P1} ou {P2} touche son téléphone, il/elle boit.",
    "Règle : si {P} détourne le regard en premier, il/elle boit.",
    "Règle : celui entre {P1} et {P2} qui dit 'non mais c'est pas pareil' boit.",
    "{P1} et {P2} boivent en se regardant dans les yeux. Pas le droit de rire.",
    "Règle : si {P} refuse de répondre = 3 gorgées.",
    "{P}, trinque avec {O} et dis un truc que t'apprécies chez lui/elle.",
    "Règle : interdiction de croiser les bras. Infraction = boire.",
    "Le prochain entre {P1} et {P2} qui dit 'hein' ou 'quoi' boit 2 gorgées.",
  ],
  ose: [
    "{P}, c'est quoi ton fantasme le plus inavouable ?",
    "{P}, décris ton premier baiser. Bien ou catastrophique ?",
    "{P}, si tu devais embrasser {O} ce soir, comment tu t'y prendrais ?",
    "{P}, c'est quoi la chose la plus osée que t'aies faite avec quelqu'un ?",
    "{P}, tu préfères les préliminaires longs ou aller droit au but ?",
    "{P}, l'endroit le plus insolite où tu as embrassé quelqu'un ?",
    "{P}, c'est quoi le truc qui te rend le/la plus attirant(e) selon toi ?",
    "{P}, t'as déjà eu un crush sur quelqu'un de 'interdit' ?",
    "{P}, c'est quoi le message le plus audacieux que t'aies envoyé ?",
    "{P}, tu préfères qu'on te murmure à l'oreille ou qu'on te regarde sans rien dire ?",
    "{P}, décris ta soirée parfaite avec {O} qui se termine... très bien.",
    "{P}, c'est quoi le compliment physique qui te fait le plus d'effet ?",
    "{P}, t'as déjà fait semblant de ne pas être attiré(e) par {O} ?",
    "{P}, si {O} devait te séduire, quel serait le move parfait ?",
    "{P}, quel vêtement sur {O} te ferait perdre tes moyens ?",
    "{P}, la tension la plus forte que t'aies ressentie sans que rien ne se passe ?",
  ],
  defi_ose: [
    "{P}, chuchote quelque chose à l'oreille de {O}. Le contenu reste secret.",
    "{P}, fais deviner un mot à {O} en le dessinant sur sa main.",
    "{P}, enlève un accessoire. {O} choisit lequel.",
    "{P}, dis à {O} ce que tu as pensé la première fois que tu l'as vu(e). Dans les yeux.",
    "{P}, masse les épaules de {O} pendant 20 secondes.",
    "{P}, décris ce que tu porterais pour un date avec {O}. {O} note sur 10.",
    "{P}, rapproche-toi à 10 cm du visage de {O}. Tiens 10 secondes.",
    "{P}, envoie un emoji à {O} qui résume ce que tu penses. Sans expliquer.",
  ],
};
