export type RouteName =
  | 'home'
  | 'services'
  | 'service'
  | 'bridal'
  | 'process'
  | 'studios'
  | 'membership'
  | 'about'
  | 'business'
  | 'book'
  | 'orders'
  | 'account';

export type Route = {
  name: RouteName;
  serviceId?: string;
};

export type Navigation = {
  route: Route;
  navigate: (route: Route) => void;
  goBack: () => void;
  canGoBack: boolean;
};

export type Booking = {
  reference: string;
  serviceIds: string[];
  collectionMethod: 'collection' | 'studio';
  date: string;
  slot: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  instructions: string;
  status: 'Collection scheduled' | 'At the atelier' | 'Ready to return';
};
