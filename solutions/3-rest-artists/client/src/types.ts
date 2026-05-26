export interface Artist {
  id: number;
  name: string;
  year: number;
  biography: string | null;
  createAt: string;
  updatedAt: string;
}

export interface NewArtist {
  name: string;
  year: number;
  biography: string | null;
}
