const ICONS: [string[], string][] = [
  [["watch", "ghadi", "smartwatch"], "⌚"],
  [["perfume", "fragrance", "deo", "attar", "cologne"], "🧴"],
  [["headphone", "earphone", "earbud", "airpod", "headset"], "🎧"],
  [["shirt", "tshirt", "kurta"], "👕"],
  [["jeans", "pant", "trouser"], "👖"],
  [["dress", "gown", "frock", "saree", "lehenga"], "👗"],
  [["hoodie", "jacket", "sweater", "sweatshirt", "coat"], "🧥"],
  [["scarf", "muffler"], "🧣"],
  [["sock"], "🧦"],
  [["glove"], "🧤"],
  [["shoe", "sneaker", "joote", "sandal", "slipper", "chappal"], "👟"],
  [["bag", "backpack", "handbag"], "👜"],
  [["wallet", "purse"], "👛"],
  [["sunglass", "goggle", "shade", "glasses"], "🕶️"],
  [["cap", "hat", "topi"], "🧢"],
  [["mug", "cup", "coffee", "chai", "tea"], "☕"],
  [["book", "novel", "diary", "notebook", "journal"], "📚"],
  [["chocolate", "candy", "sweet", "mithai", "cookie"], "🍫"],
  [["cake"], "🎂"],
  [["camera"], "📷"],
  [["phone", "iphone", "mobile"], "📱"],
  [["laptop", "macbook"], "💻"],
  [["keyboard"], "⌨️"],
  [["mouse"], "🖱️"],
  [["speaker", "alexa"], "🔊"],
  [["game", "gaming", "ps5", "xbox", "controller", "console"], "🎮"],
  [["plant", "cactus", "succulent"], "🪴"],
  [["flower", "bouquet"], "💐"],
  [["teddy", "plush", "soft toy"], "🧸"],
  [["lamp", "candle"], "🕯️"],
  [["bottle", "flask", "tumbler", "sipper"], "🥤"],
  [["ring", "necklace", "jewellery", "jewelry", "bracelet", "earring", "chain"], "💍"],
  [["guitar"], "🎸"],
  [["football", "cricket", "ball"], "⚽"],
  [["pen"], "🖊️"],
  [["umbrella", "chhata"], "☂️"],
  [["makeup", "lipstick", "kajal"], "💄"],
  [["puzzle", "lego", "toy"], "🧩"],
  [["clock", "alarm"], "⏰"],
  [["voucher", "gift card"], "🎫"],
  [["cash", "money"], "💵"],
];

export function getIcon(text: string): string | null {
  const t = text.toLowerCase();
  const words = t.match(/[a-z0-9]+/g) ?? [];
  for (const [keys, emoji] of ICONS) {
    for (const k of keys) {
      if (k.includes(" ")) {
        if (t.includes(k)) return emoji;
      } else if (words.some((w) => w === k || w === k + "s" || w === k + "es")) {
        return emoji;
      }
    }
  }
  return null;
}