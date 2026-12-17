/*
  GALERIE FLORALY — liste des photos

  Pour ajouter une photo :
  1. Téléversez la photo dans le dossier "assets" du dépôt GitHub.
  2. Copiez une ligne { ... } ci-dessous, collez-la à la suite (avec la virgule) et changez le nom du fichier.

  - src : chemin de la photo, par exemple "assets/mariage-1.jpg"
  - alt : (facultatif) courte description de la photo, utile pour l'accessibilité.
          Retirez la ligne "alt" si vous n'en voulez pas.

  Les photos s'affichent dans l'ordre de cette liste, 3 par rangée. Pour changer l'ordre, déplacez les lignes.
  Conseil : réduisez les photos avant de les téléverser (environ 1600 px de large, moins de 500 Ko chacune)
  pour que la page reste rapide.
*/
window.FLORALY_GALLERY = [
  { src: "assets/galerie-1.jpg", alt: { fr: "Pochette kraft FLORALY tenue à la main, garnie de gerberas, d'œillets et d'une rose", en: "FLORALY kraft pouch held in hand, filled with gerberas, carnations and a rose" } },
  { src: "assets/galerie-2.jpg", alt: { fr: "Le Bloom Bar : seaux blancs remplis de gerberas, de roses, d'œillets, de gypsophile et de verdure sous un parasol à franges", en: "The Bloom Bar: white buckets filled with gerberas, roses, carnations, baby's breath and greenery under a fringed umbrella" } },
  { src: "assets/galerie-3.jpg", alt: { fr: "Bouquet dans une pochette kraft avec rubans de soie rose et sécateur rose", en: "Bouquet in a kraft pouch with pink silk ribbons and pink pruning shears" } },
  { src: "assets/galerie-4.jpg", alt: { fr: "Une cliente compose son bouquet au Bloom Bar, sous le parasol", en: "A guest creating her bouquet at the Bloom Bar, under the umbrella" } },
  { src: "assets/galerie-5.jpg", alt: { fr: "Bouquet d'œillets et de roses dans une pochette kraft, ruban rose pâle", en: "Bouquet of carnations and roses in a kraft pouch, pale pink ribbon" } },
  { src: "assets/galerie-6.jpg", alt: { fr: "Gerberas, rose et œillet réunis dans une main", en: "Gerberas, a rose and a carnation gathered in one hand" } },
  { src: "assets/galerie-7.jpg", alt: { fr: "Deux bouquets FLORALY : pochette kraft et emballage transparent avec carte", en: "Two FLORALY bouquets: kraft pouch and clear wrap with a card" } },
  { src: "assets/galerie-8.jpg", alt: { fr: "Des mains composent un bouquet d'œillets et de roses", en: "Hands arranging a bouquet of carnations and roses" } },
  { src: "assets/galerie-9.jpg", alt: { fr: "Pochette kraft garnie d'œillets et de roses, ruban crème", en: "Kraft pouch filled with carnations and roses, cream ribbon" } },
  { src: "assets/galerie-10.jpg", alt: { fr: "Le Bloom Bar garni d'œillets, de roses, d'alstroemerias et de gypsophile dans des tons de pêche et de fuchsia", en: "The Bloom Bar filled with carnations, roses, alstroemeria and baby's breath in peach and fuchsia tones" } },
  { src: "assets/galerie-11.jpg", alt: { fr: "Une main tient un petit bouquet de rose, d'œillet et de gypsophile dans une pochette kraft FLORALY", en: "A hand holding a small bouquet of rose, carnation and baby's breath in a FLORALY kraft cone" } },
  { src: "assets/galerie-12.jpg", alt: { fr: "Bouquet dans une pochette kraft FLORALY avec ruban crème et carte « Et si les fleurs devenaient une expérience? »", en: "Bouquet in a FLORALY kraft pouch with a cream ribbon and a card reading “What if flowers became an experience?”" } },
  { src: "assets/instagram-2.jpg", alt: { fr: "Alstroemerias, œillets et roses du Bloom Bar devant un miroir en arche", en: "Alstroemeria, carnations and roses from the Bloom Bar in front of an arched mirror" } },
  { src: "assets/galerie-13.jpg", alt: { fr: "La table de création : pochettes kraft, rubans, sécateurs et cartes FLORALY", en: "The creation table: kraft pouches, ribbons, pruning shears and FLORALY cards" } },
  { src: "assets/galerie-14.jpg", alt: { fr: "Deux personnes préparent un bouquet dans une pochette kraft devant une grande fenêtre", en: "Two people putting together a bouquet in a kraft pouch by a large window" } },
  { src: "assets/galerie-15.jpg", alt: { fr: "Bouquet d’hiver Floraly en papier kraft, roses rouges, lys blanc, pomme de pin et ruban bordeaux, posé sur le béton", en: "Floraly winter bouquet in kraft paper with red roses, white lily, pine cone and burgundy ribbon, resting on concrete" } },
  { src: "assets/galerie-16.jpg", alt: { fr: "Gros plan d’un bouquet d’hiver : lys blanc, calla, roses rouges, baies et pomme de pin sur un mur de briques", en: "Close-up of a winter bouquet: white lily, calla, red roses, berries and pine cone against a brick wall" } },
  { src: "assets/galerie-17.jpg", alt: { fr: "Bouquet d’hiver Floraly dans son emballage kraft avec autocollant, devant un mur de briques", en: "Floraly winter bouquet in its kraft wrapping with sticker, in front of a brick wall" } }
];

/*
  INSTAGRAM (section « Suivez l'univers FLORALY » sur la page d'accueil)

  - handle : le nom du compte, sans le @
  - photos : les 6 photos affichées. Chaque photo mène au compte Instagram.
             Mettez le chemin de n'importe quelle photo du dossier "assets".
*/
window.FLORALY_INSTAGRAM = {
  handle: "floraly.bloombar",
  photos: [
    "assets/galerie-2.jpg",
    "assets/galerie-1.jpg",
    "assets/galerie-6.jpg",
    "assets/instagram-1.jpg",
    "assets/instagram-2.jpg",
    "assets/instagram-3.jpg"
  ]
};
