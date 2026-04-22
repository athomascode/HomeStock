export interface InventoryItem {
    id: number;
    name: string;
    category: string;
    quantity: number;
    targetQuantity: number;
    unit: string;
    image?: string;
}
