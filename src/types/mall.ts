export interface Shop {
  id: string;
  name: string;
  category: string;
  floor: number;
  description: string;
  image: string;
  timing: string;
  contact: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  shopId: string;
  discount: string;
  validTill: string;
  image: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Floor {
  id: number;
  name: string;
  description: string;
  shops: string[];
}
