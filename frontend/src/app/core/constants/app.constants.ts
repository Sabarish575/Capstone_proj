export const APP_CONSTANTS = {
  APP_NAME: 'Healthy Food Platform',
  TOKEN_KEY: 'access_token',
  REFRESH_TOKEN_KEY: 'refresh_token',
  ROLE_KEY: 'role',
  USER_ID_KEY: 'user_id',
  USER_NAME_KEY: 'user_name',
  REMEMBER_ME_KEY: 'remember_me',
  SESSION_TIMEOUT: 7200000
};

export const ROLES = {
  CUSTOMER: 'CUSTOMER',
  MANAGER: 'MANAGER',
  ADMIN: 'ADMIN'
} as const;

export const ORDER_STATUS = {
  PENDING: 'PENDING',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED'
} as const;

export const PRODUCT_CATEGORIES = [
  'Breakfast',
  'Lunch',
  'Dinner',
  'Organic',
  'Snacks',
  'Beverages',
  'Desserts'
];
