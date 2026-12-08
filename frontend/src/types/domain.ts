export type OrderStatus = 'CREATED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'DELAYED'
export interface Order { id: number; orderNumber: string; customerName: string; firstProductName: string | null; createdAt: string; totalAmount: number; status: OrderStatus; warehouseName: string | null; itemCount: number }
export interface InventoryItem { sku: string; productName: string; category: string | null; warehouseName: string; onHand: number; reserved: number; available: number; reorderLevel: number; status: 'HEALTHY' | 'LOW_STOCK' | 'OUT_OF_STOCK' }
export interface Warehouse { code: string; name: string; city: string; address: string | null; capacityUnits: number; usedUnits: number; utilizationPercent: number; managerName: string | null; status: string }
export interface Shipment { shipmentNumber: string; orderNumber: string; customerName: string; destination: string; carrier: string; estimatedDelivery: string | null; status: string }
export interface DashboardSummary { totalOrders: number; totalRevenue: number; delayedShipments: number; fulfillmentRate: number; lowStockProducts: number }
