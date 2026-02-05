export interface InventoryItem {
    id: string | number;
    name: string;
    category: string;
    quantity: number;
    targetQuantity: number;
    unit: string;
}
