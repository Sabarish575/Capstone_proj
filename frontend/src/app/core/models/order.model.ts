export interface Order {
  id: number;
  user_id?: number;
  total_amount: number;
  discount_amount: number;
  final_amount: number;
  status: string;
  order_date: string;
}

export interface OrderDetail extends Order {
  user_id: number;
  items: OrderItem[];
}

export interface OrderItem {
  product_id: number;
  quantity: number;
  price: number;
}

export interface CreateOrderRequest {
  items: OrderItem[];
}

export interface OrderResponse {
  message: string;
  order_id: number;
  total_amount: number;
  discount_amount: number;
  final_amount: number;
  subscriber_discount_applied: boolean;
}
