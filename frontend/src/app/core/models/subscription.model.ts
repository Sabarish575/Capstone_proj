export interface Plan {
  id: number;
  name: string;
  duration: number;
  price: number;
  description?: string;
}

export interface Subscription {
  id: number;
  plan_name: string;
  duration: number;
  price: number;
  created_at?: string;
  end_date?: string;
  is_active?: boolean;
}

export interface SubscribeRequest {
  plan_id: number;
}

export interface OrderResponse {
  message: string;
  order_id: number;
  total_amount: number;
  discount_amount: number;
  final_amount: number;
  subscriber_discount_applied: boolean;
}
