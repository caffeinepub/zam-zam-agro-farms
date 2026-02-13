export interface GalleryImage {
  src: string;
  alt: string;
}

export interface LivestockGallery {
  title: string;
  images: GalleryImage[];
}

export const sheepGallery: LivestockGallery = {
  title: 'Sheep',
  images: [
    {
      src: '/assets/generated/sheep-photo-1.dim_1200x800.png',
      alt: 'Quality sheep - Photo 1',
    },
    {
      src: '/assets/generated/sheep-photo-2.dim_1200x800.png',
      alt: 'Quality sheep - Photo 2',
    },
    {
      src: '/assets/generated/sheep-photo-3.dim_1200x800.png',
      alt: 'Quality sheep - Photo 3',
    },
  ],
};

export const goatGallery: LivestockGallery = {
  title: 'Goats',
  images: [
    {
      src: '/assets/generated/goat-photo-1.dim_1200x800.png',
      alt: 'Quality goats - Photo 1',
    },
    {
      src: '/assets/generated/goat-photo-2.dim_1200x800.png',
      alt: 'Quality goats - Photo 2',
    },
    {
      src: '/assets/generated/goat-photo-3.dim_1200x800.png',
      alt: 'Quality goats - Photo 3',
    },
  ],
};
