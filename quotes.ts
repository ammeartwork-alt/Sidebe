export type Quote = {
  text: string;
  author: string;
  art: string;
  /** rotation in degrees for the printed-card tilt */
  tilt: number;
  position: string;
  floatClass: string;
  ink: "orange" | "blue" | "pink";
};

export const floatingQuotes: Quote[] = [
  {
    text: "Music is the shorthand of emotion.",
    author: "Leo Tolstoy",
    art: "images/quote-1.jpg",
    tilt: -7,
    position:
      "top-[3%] left-[3%] w-[46%] max-w-[210px] md:top-[4%] md:left-[2%] md:w-[23%] md:max-w-[290px]",
    floatClass: "float-a",
    ink: "orange",
  },
  {
    text: "Without music, life would be a mistake.",
    author: "Friedrich Nietzsche",
    art: "images/quote-2.jpg",
    tilt: 5,
    position:
      "top-[15%] right-[3%] w-[45%] max-w-[200px] md:top-[27%] md:right-[4%] md:w-[23%] md:max-w-[275px]",
    floatClass: "float-b",
    ink: "blue",
  },
  {
    text: "When it hits you, you feel no pain.",
    author: "Bob Marley",
    art: "images/quote-3.jpg",
    tilt: -4,
    position:
      "hidden md:block md:bottom-[4%] md:left-[3%] md:w-[22%] md:max-w-[265px]",
    floatClass: "float-c",
    ink: "pink",
  },
  {
    text: "The only truth is music.",
    author: "Jack Kerouac",
    art: "images/quote-1.jpg",
    tilt: 8,
    position:
      "hidden md:block md:bottom-[20%] md:right-[3%] md:w-[20%] md:max-w-[235px]",
    floatClass: "float-d",
    ink: "blue",
  },
];

export const wallQuotes = [
  {
    text: "Music expresses that which cannot be said and on which it is impossible to remain silent.",
    author: "Oscar Wilde",
  },
  {
    text: "Where words fail, music speaks.",
    author: "Hans Christian Andersen",
  },
  {
    text: "Music is the strongest form of magic.",
    author: "Marilyn Manson",
  },
  {
    text: "I don't sing because I'm happy; I'm happy because I sing.",
    author: "William James",
  },
  {
    text: "One should always be drunk. That's all there is to it.",
    author: "Charles Baudelaire",
  },
  {
    text: "If music be the food of love, play on.",
    author: "William Shakespeare",
  },
];

export const lyricTicker = [
  "DREAMS OF WAKING",
  "A CITY OF GLASS",
  "STAY WOKE",
  "THE BASSLINE WALKS IN FIRST",
  "TOUCH IN THE NIGHT",
  "PLAY IT LOUD",
  "SIDE B, TRACK THREE",
];
