export type Testimonial = {
  name: string;
  role: string;
  avatar: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Aarav Mehta",
    role: "Verified subscriber",
    avatar: "/seq/00018.jpg",
    quote:
      "The oolong has become my evening ritual. It feels layered and precise without ever becoming fussy.",
  },
  {
    name: "Mira Kapoor",
    role: "Verified buyer",
    avatar: "/seq/00052.jpg",
    quote:
      "Beautiful packaging, fast delivery, and the matcha whisked into the smoothest cup I have made at home.",
  },
  {
    name: "Dev Shah",
    role: "Verified buyer",
    avatar: "/seq/00120.jpg",
    quote:
      "Ridom tastes like someone cared about every step, from leaf selection to the first opening of the tin.",
  },
  {
    name: "Nadia Rao",
    role: "Verified gift recipient",
    avatar: "/seq/00180.jpg",
    quote:
      "The Earl Grey is refined, aromatic, and quietly luxurious. It made a perfect client gift.",
  },
];
