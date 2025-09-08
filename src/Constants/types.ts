export interface ProductT{
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}


export interface QueryT {
  priceRange?: number;
  search?: string;
  category?: string;
  sortby?: string;
}

export interface OptionT {
  value: string;
  label: string;
}

export interface FetchDataT{
  status: "idle" | "loading" | "succeeded" | "failed";
  items: ProductT[];
  error: string | null;
}
export interface CartProductT {
  product: ProductT;
  count: number;
}

export interface CartStateT {
  cartProducts: CartProductT[];
  totalItems: number;
  totalPrice: string;
}

export interface SelectorT{
  fetchData: FetchDataT;
  cartData: CartStateT;
}