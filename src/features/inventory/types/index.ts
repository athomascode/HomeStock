export interface InventoryItem {
    uid: string;
    name: string;
    category: string;
    quantity: number;
    minquantity: number;
    unit: string;
    expirydate?: string;
    notes?: string;
}

export interface Category {
    id: string;
    name: string;
}

export interface ShoppingItem {
    id?: string;
    uid: string;
    itemName: string;
    quantity: number;
    unit?: string;
    isPurchased: boolean;
    category?: string;
}

export interface HistoryItem {
    id: string;
    itemName: string;
    action: string; // e.g., 'added', 'consumed', 'deleted'
    amount: number;
    timestamp: string;
}

export interface HistoryResponse {
    data: HistoryItem[];
    filters: any;
    meta: any;
}
