export interface Wish {
  id: number;
  name: string;
  message: string;
  date: string;
}

export interface Venue {
  name: string;
  address: string;
  description: string;
  imageUrl: string;
}

export interface EventDetails {
  date: string;
  time: string;
  venue: string;
  address: string;
  icon: string;
}
