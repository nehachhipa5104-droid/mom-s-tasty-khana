export type Timestamp = bigint;
export type MenuItemId = bigint;
export type OrderId = bigint;

export interface MenuItem {
  id: MenuItemId;
  name: string;
  price: string;
  description: string;
  imageUrl: string;
  isAvailable: boolean;
}

export interface MenuItemInput {
  name: string;
  price: string;
  description: string;
  imageUrl: string;
  isAvailable: boolean;
}

export interface Order {
  id: OrderId;
  customerName: string;
  customerPhone: string;
  eventType: string;
  peopleCount: bigint;
  menuSelection: string;
  deliveryAddress: string;
  orderDateTime: string;
  locationInfo: string;
  createdAt: Timestamp;
}

export interface OrderInput {
  customerName: string;
  customerPhone: string;
  eventType: string;
  peopleCount: bigint;
  menuSelection: string;
  deliveryAddress: string;
  orderDateTime: string;
  locationInfo: string;
}
