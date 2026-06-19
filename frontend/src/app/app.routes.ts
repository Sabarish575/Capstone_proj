import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/home/home.component').then(m => m.HomeComponent)
      },
      {
        path: 'products',
        loadComponent: () =>
          import('./features/products/product-list/product-list.component').then(m => m.ProductListComponent)
      },
      {
        path: 'products/:id',
        loadComponent: () =>
          import('./features/products/product-details/product-details.component').then(m => m.ProductDetailsComponent)
      },
      {
        path: 'subscriptions',
        loadComponent: () =>
          import('./features/subscriptions/subscriptions.component').then(m => m.SubscriptionsComponent)
      },
      {
        path: 'login',
        loadComponent: () =>
          import('./features/auth/login/login.component').then(m => m.LoginComponent)
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./features/auth/register/register.component').then(m => m.RegisterComponent)
      },
      {
        path: 'forgot-password',
        loadComponent: () =>
          import('./features/auth/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent)
      },
      {
        path: 'reset-password',
        loadComponent: () =>
          import('./features/auth/reset-password/reset-password.component').then(m => m.ResetPasswordComponent)
      },
      {
        path: 'cart',
        loadComponent: () =>
          import('./features/cart/cart.component').then(m => m.CartComponent),
        canActivate: [authGuard]
      },
      {
        path: 'checkout',
        loadComponent: () =>
          import('./features/checkout/checkout.component').then(m => m.CheckoutComponent),
        canActivate: [authGuard]
      },
      {
        path: 'orders/:id',
        loadComponent: () =>
          import('./features/orders/order-details/order-details.component').then(m => m.OrderDetailsComponent),
        canActivate: [authGuard]
      },
      {
        path: 'customer/dashboard',
        loadComponent: () =>
          import('./features/customer/customer.component').then(m => m.CustomerComponent),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['CUSTOMER'] }
      },
      {
        path: 'customer/orders',
        loadComponent: () =>
          import('./features/orders/my-orders/my-orders.component').then(m => m.MyOrdersComponent),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['CUSTOMER'] }
      },
      {
        path: 'customer/subscriptions',
        loadComponent: () =>
          import('./features/subscriptions/subscriptions.component').then(m => m.SubscriptionsComponent),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['CUSTOMER'] }
      },
      {
        path: 'manager/dashboard',
        loadComponent: () =>
          import('./features/manager/manager.component').then(m => m.ManagerComponent),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['MANAGER'] }
      },
      {
        path: 'manager/products',
        loadComponent: () =>
          import('./features/manager/manager.component').then(m => m.ManagerComponent),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['MANAGER'] }
      },
      {
        path: 'admin/dashboard',
        loadComponent: () =>
          import('./features/admin/admin.component').then(m => m.AdminComponent),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'admin/users',
        loadComponent: () =>
          import('./features/admin/admin.component').then(m => m.AdminComponent),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'admin/products',
        loadComponent: () =>
          import('./features/admin/admin.component').then(m => m.AdminComponent),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'admin/orders',
        loadComponent: () =>
          import('./features/admin/admin.component').then(m => m.AdminComponent),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'admin/categories',
        loadComponent: () =>
          import('./features/admin/admin.component').then(m => m.AdminComponent),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'admin/plans',
        loadComponent: () =>
          import('./features/admin/admin.component').then(m => m.AdminComponent),
        canActivate: [authGuard, roleGuard],
        data: { roles: ['ADMIN'] }
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
