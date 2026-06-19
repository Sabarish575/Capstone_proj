export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    PROFILE: '/auth/profile'
  },
  USERS: {
    PROFILE: '/users/profile',
    ALL: '/users',
    BY_ID: (id: number) => `/users/${id}`,
    STATUS: (id: number) => `/users/status/${id}`,
    ROLE: (id: number) => `/users/role/${id}`
  },
  PRODUCTS: {
    ALL: '/products',
    BY_ID: (id: number) => `/products/${id}`
  },
  CART: {
    ALL: '/cart',
    ADD: '/cart/add',
    UPDATE: '/cart/update',
    REMOVE: (id: number) => `/cart/remove/${id}`
  },
  ORDERS: {
    ALL: '/orders',
    BY_ID: (id: number) => `/orders/${id}`,
    STATUS: (id: number) => `/orders/status/${id}`
  },
  REVIEWS: {
    ALL: '/reviews',
    BY_PRODUCT: (id: number) => `/reviews/product/${id}`,
    DELETE: (id: number) => `/reviews/${id}`
  },
  PLANS: {
    ALL: '/plans'
  },
  SUBSCRIPTIONS: {
    ALL: '/subscriptions',
    SUBSCRIBE: '/subscribe',
    DELETE: (id: number) => `/subscriptions/${id}`
  }
};
