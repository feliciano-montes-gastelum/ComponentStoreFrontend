import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Language = 'es' | 'en';

const textTranslations: Record<string, Record<Language, string>> = {
  'Sign in': { es: 'Iniciar sesión', en: 'Sign in' },
  'Register': { es: 'Registrarse', en: 'Register' },
  'Username or email': { es: 'Usuario o correo electrónico', en: 'Username or email' },
  'Password': { es: 'Contraseña', en: 'Password' },
  'Forgot your password?': { es: '¿Olvidaste tu contraseña?', en: 'Forgot your password?' },
  "Don't have an account?": { es: '¿No tienes una cuenta?', en: "Don't have an account?" },
  'Already have an account?': { es: '¿Ya tienes una cuenta?', en: 'Already have an account?' },
  'Access your profile, component requests and purchase history.': {
    es: 'Accede a tu perfil, solicitudes de componentes e historial de compras.',
    en: 'Access your profile, component requests and purchase history.',
  },
  'Create your account to request components and manage purchases.': {
    es: 'Crea tu cuenta para solicitar componentes y administrar tus compras.',
    en: 'Create your account to request components and manage purchases.',
  },
  'Username': { es: 'Usuario', en: 'Username' },
  'Email': { es: 'Correo electrónico', en: 'Email' },
  'Confirm password': { es: 'Confirmar contraseña', en: 'Confirm password' },
  'First name': { es: 'Nombre', en: 'First name' },
  'Middle name': { es: 'Segundo nombre', en: 'Middle name' },
  'Last name': { es: 'Apellido paterno', en: 'Last name' },
  'Second last name': { es: 'Apellido materno', en: 'Second last name' },
  'Contact number': { es: 'Número de contacto', en: 'Contact number' },
  'Optional profile details': { es: 'Datos opcionales del perfil', en: 'Optional profile details' },
  'Address line 1': { es: 'Dirección línea 1', en: 'Address line 1' },
  'Address line 2': { es: 'Dirección línea 2', en: 'Address line 2' },
  'City': { es: 'Ciudad', en: 'City' },
  'State / province': { es: 'Estado / provincia', en: 'State / province' },
  'Postal code': { es: 'Código postal', en: 'Postal code' },
  'Country': { es: 'País', en: 'Country' },
  'Show password': { es: 'Mostrar contraseña', en: 'Show password' },
  'Hide password': { es: 'Ocultar contraseña', en: 'Hide password' },
  'Remembered your password?': { es: '¿Recordaste tu contraseña?', en: 'Remembered your password?' },
  'Reset password': { es: 'Restablecer contraseña', en: 'Reset password' },
  'Forgot password': { es: 'Recuperar contraseña', en: 'Forgot password' },
  'My bag': { es: 'Mi bolsa', en: 'My bag' },
  'My Bag': { es: 'Mi bolsa', en: 'My Bag' },
  'My Requests': { es: 'Mis solicitudes', en: 'My Requests' },
  'New request': { es: 'Nueva solicitud', en: 'New request' },
  'My History': { es: 'Mi historial', en: 'My History' },
  'Profile': { es: 'Perfil', en: 'Profile' },
  'Log out': { es: 'Cerrar sesión', en: 'Log out' },
  'Admin': { es: 'Administración', en: 'Admin' },
  'Dashboard': { es: 'Panel', en: 'Dashboard' },
  'Inventory': { es: 'Inventario', en: 'Inventory' },
  'Component Types': { es: 'Tipos de componentes', en: 'Component Types' },
  'Users': { es: 'Usuarios', en: 'Users' },
  'Purchase Bags': { es: 'Bolsas de compra', en: 'Purchase Bags' },
  'Pickup Availability': { es: 'Disponibilidad de recogida', en: 'Pickup Availability' },
  'Component Requests': { es: 'Solicitudes de componentes', en: 'Component Requests' },
  'Inventory History': { es: 'Historial de inventario', en: 'Inventory History' },
  'Home': { es: 'Inicio', en: 'Home' },
  'Back': { es: 'Volver', en: 'Back' },
  'Save': { es: 'Guardar', en: 'Save' },
  'Delete': { es: 'Eliminar', en: 'Delete' },
  'Edit': { es: 'Editar', en: 'Edit' },
  'Search': { es: 'Buscar', en: 'Search' },
  'Loading…': { es: 'Cargando…', en: 'Loading…' },
  'No results': { es: 'No hay resultados', en: 'No results' },
  'Quantity': { es: 'Cantidad', en: 'Quantity' },
  'Status': { es: 'Estado', en: 'Status' },
  'Actions': { es: 'Acciones', en: 'Actions' },
  'Notes': { es: 'Notas', en: 'Notes' },
  'Name': { es: 'Nombre', en: 'Name' },
  'Description': { es: 'Descripción', en: 'Description' },
  'Manufacturer': { es: 'Fabricante', en: 'Manufacturer' },
  'Price': { es: 'Precio', en: 'Price' },
  'Available': { es: 'Disponible', en: 'Available' },
  'Unavailable': { es: 'No disponible', en: 'Unavailable' },
  'Yes': { es: 'Sí', en: 'Yes' },
  'No': { es: 'No', en: 'No' },
  'Submit': { es: 'Enviar', en: 'Submit' },
  'Close': { es: 'Cerrar', en: 'Close' },
  'Back to catalog': { es: 'Volver al catálogo', en: 'Back to catalog' },
  'Create your account': { es: 'Crea tu cuenta', en: 'Create your account' },
  'Registered visitors can request components, hold items for pickup, and track their history.': {
    es: 'Los visitantes registrados pueden solicitar componentes, apartar artículos para recogerlos y consultar su historial.',
    en: 'Registered visitors can request components, hold items for pickup, and track their history.',
  },
  'At least 6 characters.': { es: 'Al menos 6 caracteres.', en: 'At least 6 characters.' },
  'At least 8 characters, including one special character (e.g. ! @ # $ % &.).': {
    es: 'Al menos 8 caracteres, incluido un carácter especial (por ejemplo, ! @ # $ % &.).',
    en: 'At least 8 characters, including one special character (e.g. ! @ # $ % &.).',
  },
  'Password must contain at least one special character (e.g. ! @ # $ % &.).': {
    es: 'La contraseña debe incluir al menos un carácter especial (por ejemplo, ! @ # $ % &.).',
    en: 'Password must contain at least one special character (e.g. ! @ # $ % &.).',
  },
  'Passwords do not match.': { es: 'Las contraseñas no coinciden.', en: 'Passwords do not match.' },
  'Contact & address (optional)': { es: 'Contacto y dirección (opcionales)', en: 'Contact & address (optional)' },
  'State / Province': { es: 'Estado / provincia', en: 'State / Province' },
  'Create account': { es: 'Crear cuenta', en: 'Create account' },
  'Reset your password': { es: 'Restablece tu contraseña', en: 'Reset your password' },
  'Enter the email on your account and we\'ll send you a 6-digit code.': {
    es: 'Ingresa el correo electrónico de tu cuenta y te enviaremos un código de 6 dígitos.',
    en: 'Enter the email on your account and we\'ll send you a 6-digit code.',
  },
  'Send reset code': { es: 'Enviar código de restablecimiento', en: 'Send reset code' },
  '6-digit code': { es: 'Código de 6 dígitos', en: '6-digit code' },
  'Verify code': { es: 'Verificar código', en: 'Verify code' },
  'Sending…': { es: 'Enviando…', en: 'Sending…' },
  "Didn't get a code? Resend": { es: '¿No recibiste el código? Reenviar', en: "Didn't get a code? Resend" },
  'Use a different email': { es: 'Usar otro correo electrónico', en: 'Use a different email' },
  'Choose a new password for your account.': {
    es: 'Elige una nueva contraseña para tu cuenta.',
    en: 'Choose a new password for your account.',
  },
  'New password': { es: 'Nueva contraseña', en: 'New password' },
  'Confirm new password': { es: 'Confirmar nueva contraseña', en: 'Confirm new password' },
  'Start over': { es: 'Empezar de nuevo', en: 'Start over' },
  'Your password has been reset successfully.': {
    es: 'Tu contraseña se restableció correctamente.',
    en: 'Your password has been reset successfully.',
  },
  'My profile': { es: 'Mi perfil', en: 'My profile' },
  'Loading your profile…': { es: 'Cargando tu perfil…', en: 'Loading your profile…' },
  'Unable to load your profile': { es: 'No se pudo cargar tu perfil', en: 'Unable to load your profile' },
  'Please try again in a moment.': { es: 'Inténtalo de nuevo en un momento.', en: 'Please try again in a moment.' },
  'Role': { es: 'Rol', en: 'Role' },
  'Administrator': { es: 'Administrador', en: 'Administrator' },
  'Guest': { es: 'Invitado', en: 'Guest' },
  'Last sign-in': { es: 'Último inicio de sesión', en: 'Last sign-in' },
  'This is your first sign-in': { es: 'Este es tu primer inicio de sesión', en: 'This is your first sign-in' },
  'Session expires': { es: 'La sesión vence', en: 'Session expires' },
  'Personal information': { es: 'Información personal', en: 'Personal information' },
  'Save changes': { es: 'Guardar cambios', en: 'Save changes' },
  'Cancel': { es: 'Cancelar', en: 'Cancel' },
  'View past bags': { es: 'Ver bolsas anteriores', en: 'View past bags' },
  'Loading your bag…': { es: 'Cargando tu bolsa…', en: 'Loading your bag…' },
  'Unable to load your bag': { es: 'No se pudo cargar tu bolsa', en: 'Unable to load your bag' },
  'Your bag is empty': { es: 'Tu bolsa está vacía', en: 'Your bag is empty' },
  "Browse the catalog and add components you'd like to pick up.": {
    es: 'Consulta el catálogo y agrega los componentes que deseas recoger.',
    en: "Browse the catalog and add components you'd like to pick up.",
  },
  'Browse the catalog': { es: 'Consultar el catálogo', en: 'Browse the catalog' },
  'Part #': { es: 'No. de parte', en: 'Part #' },
  'Available stock': { es: 'Existencia disponible', en: 'Available stock' },
  'Unit price': { es: 'Precio unitario', en: 'Unit price' },
  'Subtotal': { es: 'Subtotal', en: 'Subtotal' },
  'Bag total': { es: 'Total de la bolsa', en: 'Bag total' },
  'Pickup date & time': { es: 'Fecha y hora de recogida', en: 'Pickup date & time' },
  'Pickup status': { es: 'Estado de recogida', en: 'Pickup status' },
  'Pickup date': { es: 'Fecha de recogida', en: 'Pickup date' },
  'Pickup time': { es: 'Hora de recogida', en: 'Pickup time' },
  'Checking availability…': { es: 'Consultando disponibilidad…', en: 'Checking availability…' },
  'Notes for pickup (optional)': { es: 'Notas para la recogida (opcionales)', en: 'Notes for pickup (optional)' },
  'Request pickup': { es: 'Solicitar recogida', en: 'Request pickup' },
  'Update pickup request': { es: 'Actualizar solicitud de recogida', en: 'Update pickup request' },
  'Submitting…': { es: 'Enviando…', en: 'Submitting…' },
};

const translations: Record<Language, Record<string, string>> = {
  es: {
    'skip.main': 'Saltar al contenido principal',
    'nav.home': 'Inicio',
    'nav.requests': 'Mis solicitudes',
    'nav.history': 'Mi historial',
    'nav.admin': 'Administración',
    'nav.dashboard': 'Panel',
    'nav.inventory': 'Inventario',
    'nav.componentTypes': 'Tipos de componentes',
    'nav.users': 'Usuarios',
    'nav.purchaseBags': 'Bolsas de compra',
    'nav.pickupAvailability': 'Disponibilidad de recogida',
    'nav.componentRequests': 'Solicitudes de componentes',
    'nav.inventoryHistory': 'Historial de inventario',
    'nav.profile': 'Perfil',
    'nav.logout': 'Cerrar sesión',
    'nav.signIn': 'Iniciar sesión',
    'nav.register': 'Registrarse',
    'nav.bag': 'Mi bolsa',
    'nav.openMenu': 'Abrir menú de navegación',
    'nav.accountMenu': 'Menú de cuenta',
    'nav.footer': 'Pie de página',
    'language.label': 'Idioma',
    'language.es': 'Español',
    'language.en': 'English',
    'home.heroTitle': 'Encuentra el componente electrónico adecuado, disponible y listo para entregar.',
    'home.heroDescription': 'Consulta nuestro catálogo de componentes con disponibilidad y precios en tiempo real.',
    'catalog.title': 'Catálogo de componentes',
    'catalog.description': 'Consulta los componentes electrónicos disponibles, sus precios y existencias.',
    'catalog.search': 'Buscar componentes',
    'catalog.searchPlaceholder': 'Nombre, número de parte o fabricante',
    'catalog.componentType': 'Tipo de componente',
    'catalog.allTypes': 'Todos los tipos',
    'catalog.clearFilters': 'Limpiar filtros',
    'catalog.loading': 'Cargando componentes…',
    'catalog.error': 'Algo salió mal',
    'catalog.emptyTitle': 'No se encontraron componentes',
    'catalog.emptyDescription': 'Prueba con otro término de búsqueda o limpia los filtros.',
    'catalog.paginator': 'Seleccionar página de componentes',
    'catalog.back': 'Volver al catálogo',
    'catalog.notFound': 'Componente no encontrado',
    'catalog.notFoundDescription': 'Puede haber sido eliminado o desactivado.',
    'catalog.manufacturer': 'Fabricante',
    'catalog.partNumber': 'No. de parte',
    'catalog.quantity': 'Cantidad para agregar a la bolsa',
    'catalog.adding': 'Agregando…',
    'catalog.add': 'Agregar a la bolsa',
    'catalog.request': '¿No encuentras lo que necesitas? Solicita un componente nuevo',
    'catalog.images': 'Imágenes del componente',
    'catalog.unavailable': 'No disponible',
    'catalog.addToBagFor': 'Agregar',
    'catalog.toBag': 'a la bolsa',
    'product.add': 'Agregar a la bolsa',
    'product.adding': 'Agregando…',
    'footer.disclaimer': 'Los precios y la disponibilidad mostrados son solo informativos.',
    'footer.catalog': 'Catálogo',
  },
  en: {
    'skip.main': 'Skip to main content',
    'nav.home': 'Home',
    'nav.requests': 'My Requests',
    'nav.history': 'My History',
    'nav.admin': 'Admin',
    'nav.dashboard': 'Dashboard',
    'nav.inventory': 'Inventory',
    'nav.componentTypes': 'Component Types',
    'nav.users': 'Users',
    'nav.purchaseBags': 'Purchase Bags',
    'nav.pickupAvailability': 'Pickup Availability',
    'nav.componentRequests': 'Component Requests',
    'nav.inventoryHistory': 'Inventory History',
    'nav.profile': 'Profile',
    'nav.logout': 'Log out',
    'nav.signIn': 'Sign in',
    'nav.register': 'Register',
    'nav.bag': 'My Bag',
    'nav.openMenu': 'Open navigation menu',
    'nav.accountMenu': 'Account menu',
    'nav.footer': 'Footer',
    'language.label': 'Language',
    'language.es': 'Español',
    'language.en': 'English',
    'home.heroTitle': 'Find the right electronic component, in stock and ready to go.',
    'home.heroDescription': 'Browse our catalog of components with real-time availability and pricing.',
    'catalog.title': 'Component catalog',
    'catalog.description': 'Browse available electronic components, prices and availability.',
    'catalog.search': 'Search components',
    'catalog.searchPlaceholder': 'Name, part number or manufacturer',
    'catalog.componentType': 'Component type',
    'catalog.allTypes': 'All types',
    'catalog.clearFilters': 'Clear filters',
    'catalog.loading': 'Loading components…',
    'catalog.error': 'Something went wrong',
    'catalog.emptyTitle': 'No components found',
    'catalog.emptyDescription': 'Try a different search term or clear your filters.',
    'catalog.paginator': 'Select page of components',
    'catalog.back': 'Back to catalog',
    'catalog.notFound': 'Component not found',
    'catalog.notFoundDescription': 'It may have been removed or deactivated.',
    'catalog.manufacturer': 'Manufacturer',
    'catalog.partNumber': 'Part #',
    'catalog.quantity': 'Quantity to add to bag',
    'catalog.adding': 'Adding…',
    'catalog.add': 'Add to bag',
    'catalog.request': "Don't see what you need? Request a new component",
    'catalog.images': 'Component images',
    'catalog.unavailable': 'Unavailable',
    'catalog.addToBagFor': 'Add',
    'catalog.toBag': 'to bag',
    'product.add': 'Add to bag',
    'product.adding': 'Adding…',
    'footer.disclaimer': 'Prices and availability shown are for informational purposes only.',
    'footer.catalog': 'Catalog',
  },
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly browser = isPlatformBrowser(this.platformId);
  private readonly languageSignal = signal<Language>(this.initialLanguage());
  readonly language = this.languageSignal.asReadonly();
  readonly isSpanish = computed(() => this.languageSignal() === 'es');

  private initialLanguage(): Language {
    if (this.browser) {
      const saved = localStorage.getItem('component-store-language');
      if (saved === 'en' || saved === 'es') return saved;
      document.documentElement.lang = 'es';
    }
    return 'es';
  }

  constructor() {
    if (this.browser) document.documentElement.lang = this.languageSignal();
  }

  setLanguage(language: Language): void {
    this.languageSignal.set(language);
    if (this.browser) {
      localStorage.setItem('component-store-language', language);
      document.documentElement.lang = language;
    }
  }

  translate(key: string): string {
    return translations[this.languageSignal()][key] ?? translations.es[key] ?? key;
  }

  translateText(text: string, language: Language = this.languageSignal()): string {
    for (const [english, translations] of Object.entries(textTranslations)) {
      if (text === english || text === translations.es) {
        return translations[language];
      }
    }
    return text;
  }
}
