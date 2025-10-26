// slides.ts
export interface Slide {
  id: number;
  title: string;
  description: string;
  image: string;
}

export const heroSlides: Slide[] = [
  { id: 1, title: "Welcome To TenTwenty Farms", description: "From our Farms to your hands", image: '/images/hero-carousel/1.webp' },
  { id: 2, title: "Client 2", description: "Cairo, Egypt", image: 'https://placehold.co/600x400/555/31343C?text=slide2' },
  { id: 3, title: "Client 3", description: "Nairobi, Kenya", image: 'https://placehold.co/600x400/444/31343d?text=slide3' },
];
