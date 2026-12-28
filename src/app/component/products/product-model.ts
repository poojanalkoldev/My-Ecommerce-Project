
export interface IProduct {
  _id: string;
  title: string;
  product_description: string[];
  rating: number;
  reviews_count: number;
  images: string[];
  total_price: string;
  category: string;
  subcategory: string;
}

export interface IProductResponse {
  data: IProduct[];
  pagination: {
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
  };
}
