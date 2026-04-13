import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Order {
    id: bigint;
    orderDetails: string;
    name: string;
    timestamp: bigint;
    mobile: string;
}
export interface backendInterface {
    getOrders(): Promise<Array<Order>>;
    submitOrder(name: string, mobile: string, orderDetails: string): Promise<boolean>;
}
