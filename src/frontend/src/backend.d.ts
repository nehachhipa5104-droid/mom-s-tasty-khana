import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MenuItem {
    id: MenuItemId;
    name: string;
    isAvailable: boolean;
    description: string;
    imageUrl: string;
    price: string;
}
export type Timestamp = bigint;
export type MenuItemId = bigint;
export interface OrderInput {
    customerName: string;
    deliveryAddress: string;
    menuSelection: string;
    customerPhone: string;
    orderDateTime: string;
    peopleCount: bigint;
    locationInfo: string;
    eventType: string;
}
export interface Order {
    id: OrderId;
    customerName: string;
    deliveryAddress: string;
    menuSelection: string;
    customerPhone: string;
    createdAt: Timestamp;
    orderDateTime: string;
    peopleCount: bigint;
    locationInfo: string;
    eventType: string;
}
export interface MenuItemInput {
    name: string;
    isAvailable: boolean;
    description: string;
    imageUrl: string;
    price: string;
}
export type OrderId = bigint;
export interface backendInterface {
    addMenuItem(input: MenuItemInput): Promise<MenuItem>;
    deleteMenuItem(id: MenuItemId): Promise<boolean>;
    getMenuItems(): Promise<Array<MenuItem>>;
    getOrders(): Promise<Array<Order>>;
    isAdmin(): Promise<boolean>;
    setAdmin(): Promise<boolean>;
    submitOrder(input: OrderInput): Promise<Order>;
    updateMenuItem(id: MenuItemId, input: MenuItemInput): Promise<boolean>;
}
