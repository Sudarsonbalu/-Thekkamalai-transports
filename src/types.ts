export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  description: string;
  highlights: string[];
  vehicleTypes: string[];
  icon: string;
  badge: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  tag: string;
}

export interface DistrictInfo {
  name: string;
  zone: 'North' | 'South' | 'West' | 'Central' | 'East';
  isMajorHub?: boolean;
  coordinates?: { x: number; y: number }; // percentage on stylized TN map
}

export interface InterstateRoute {
  id: string;
  state: string;
  tagline: string;
  keyCities: string[];
  highwayCorridors: string[];
  routePath: string;
  highlight: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  storyTag: string;
  category: 'all' | 'highways' | 'goods' | 'city' | 'commercial';
  imageUrl: string;
  description: string;
  location: string;
  vehicleType: string;
}

export interface ContactInfo {
  phone: string;
  phoneDisplay: string;
  secondaryPhone?: string;
  secondaryPhoneDisplay?: string;
  phones: Array<{ number: string; display: string; label: string }>;
  whatsapp: string;
  whatsappDisplay: string;
  email: string;
  secondaryEmail?: string;
  emails?: string[];
  address: string;
  landmark?: string;
  city?: string;
  state?: string;
  mapUrl?: string;
  officeAddress?: string;
  officeMapUrl?: string;
  standAddress?: string;
  standMapUrl?: string;
  vehicleStand?: string;
  workingHours: string;
}
