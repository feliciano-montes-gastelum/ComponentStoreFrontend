import { Routes } from '@angular/router';

import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
    title: 'Bufalito Electrónico — Electronic Components, In Stock & Ready for Pickup',
  },
  {
    path: 'components/:id',
    loadComponent: () => import('./features/catalog/catalog-detail/catalog-detail').then((m) => m.CatalogDetail),
    title: 'Component details — Bufalito Electrónico',
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
    title: 'Sign in — Bufalito Electrónico',
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register').then((m) => m.Register),
    title: 'Register — Bufalito Electrónico',
  },
  {
    path: 'forgot-password',
    loadComponent: () => import('./features/auth/forgot-password/forgot-password').then((m) => m.ForgotPassword),
    title: 'Reset password — Bufalito Electrónico',
  },

  // Authenticated guest (and administrator) routes.
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () => import('./features/profile/profile').then((m) => m.Profile),
    title: 'My profile — Bufalito Electrónico',
  },
  {
    path: 'my-requests',
    canActivate: [authGuard],
    loadComponent: () => import('./features/requests/my-requests-list/my-requests-list').then((m) => m.MyRequestsList),
    title: 'My requests — Bufalito Electrónico',
  },
  {
    path: 'my-requests/new',
    canActivate: [authGuard],
    loadComponent: () => import('./features/requests/new-request/new-request').then((m) => m.NewRequest),
    title: 'New request — Bufalito Electrónico',
  },
  {
    path: 'my-history',
    canActivate: [authGuard],
    loadComponent: () => import('./features/history/my-history').then((m) => m.MyHistory),
    title: 'My history — Bufalito Electrónico',
  },
  {
    path: 'my-bag',
    canActivate: [authGuard],
    loadComponent: () => import('./features/purchase-bag/my-bag/my-bag').then((m) => m.MyBag),
    title: 'My bag — Bufalito Electrónico',
  },
  {
    path: 'my-bag/history',
    canActivate: [authGuard],
    loadComponent: () => import('./features/purchase-bag/my-bag-history/my-bag-history').then((m) => m.MyBagHistory),
    title: 'My bag history — Bufalito Electrónico',
  },

  // Administrator routes.
  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/dashboard/dashboard').then((m) => m.Dashboard),
    title: 'Admin dashboard — Bufalito Electrónico',
  },
  {
    path: 'admin/inventory',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/inventory/inventory-list/inventory-list').then((m) => m.InventoryList),
    title: 'Manage inventory — Bufalito Electrónico',
  },
  {
    path: 'admin/inventory/new',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/inventory/inventory-form/inventory-form').then((m) => m.InventoryForm),
    title: 'New component — Bufalito Electrónico',
  },
  {
    path: 'admin/inventory/:id/edit',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/inventory/inventory-form/inventory-form').then((m) => m.InventoryForm),
    title: 'Edit component — Bufalito Electrónico',
  },
  {
    path: 'admin/inventory/:id/images',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/inventory/inventory-images/inventory-images').then((m) => m.InventoryImages),
    title: 'Manage images — Bufalito Electrónico',
  },
  {
    path: 'admin/component-types',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/component-types/component-types-list').then((m) => m.ComponentTypesList),
    title: 'Component types — Bufalito Electrónico',
  },
  {
    path: 'admin/users',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/users/users-list').then((m) => m.UsersList),
    title: 'Users — Bufalito Electrónico',
  },
  {
    path: 'admin/users/:id',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/users/user-detail').then((m) => m.UserDetail),
    title: 'User details — Bufalito Electrónico',
  },
  {
    path: 'admin/pickup-availability',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/admin/pickup-availability/pickup-availability-list').then((m) => m.PickupAvailabilityList),
    title: 'Pickup availability — Bufalito Electrónico',
  },
  {
    path: 'admin/purchase-bags',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/admin/purchase-bags/admin-purchase-bags-list').then((m) => m.AdminPurchaseBagsList),
    title: 'Purchase bags — Bufalito Electrónico',
  },
  {
    path: 'admin/purchase-bags/:id',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/admin/purchase-bags/admin-purchase-bag-detail').then((m) => m.AdminPurchaseBagDetail),
    title: 'Purchase bag — Bufalito Electrónico',
  },
  {
    path: 'admin/scan/:userAuthenticationId',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/purchase-bags/admin-bag-scan/admin-bag-scan').then((m) => m.AdminBagScan),
    title: 'Scan customer — Bufalito Electrónico',
  },
  {
    path: 'admin/requests',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/requests/admin-requests-list').then((m) => m.AdminRequestsList),
    title: 'Component requests — Bufalito Electrónico',
  },
  {
    path: 'admin/inventory-history',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/admin/inventory-history/admin-inventory-history').then((m) => m.AdminInventoryHistory),
    title: 'Inventory history — Bufalito Electrónico',
  },

  // Error pages.
  {
    path: 'forbidden',
    loadComponent: () => import('./features/errors/forbidden/forbidden').then((m) => m.Forbidden),
    title: 'Access denied — Bufalito Electrónico',
  },
  {
    path: '**',
    loadComponent: () => import('./features/errors/not-found/not-found').then((m) => m.NotFound),
    title: 'Page not found — Bufalito Electrónico',
  },
];
