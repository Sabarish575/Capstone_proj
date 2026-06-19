export interface Review {
  id: number;
  user_id: number;
  product_id?: number;
  rating: number;
  comment?: string;
  review_date: string;
}

export interface CreateReviewRequest {
  product_id: number;
  rating: number;
  comment?: string;
}
