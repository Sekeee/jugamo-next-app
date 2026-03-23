export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  titleJp?: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  category: "news" | "activity";
}

export interface Activity {
  id: string;
  slug: string;
  title: string;
  titleJp?: string;
  description: string;
  image: string;
  date: string;
  location: string;
}

export interface Book {
  id: string;
  title: string;
  titleJp?: string;
  author: string;
  cover: string;
  description: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  album: string;
  date: string;
}

export interface Member {
  id: string;
  name: string;
  nameJp?: string;
  role: string;
  roleJp?: string;
  image: string;
  bio: string;
}
