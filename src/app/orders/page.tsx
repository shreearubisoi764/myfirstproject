import { OrderHistoryCard } from '@/components/orders/order-history-card';
import { GlassCard, CardHeader, CardTitle, CardContent } from '@/components/ui/glass-card';
import { ShoppingBag } from 'lucide-react';

// Mock data for past orders
const pastOrders = [
  {
    id: 'SPRT-1699898263744',
    date: '2024-07-20',
    status: 'Delivered',
    total: 49.99,
    items: [
      { name: 'Gardening Tools Set', quantity: 1, price: 49.99 },
    ],
  },
  {
    id: 'SPRT-1699898103112',
    date: '2024-07-18',
    status: 'Shipped',
    total: 15.99,
    items: [
      { name: 'Wheat Seeds', quantity: 1, price: 15.99 },
    ],
  },
];

export default function OrdersPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <GlassCard>
        <CardHeader>
          <div className="flex items-center gap-4">
            <ShoppingBag className="w-8 h-8 text-primary" />
            <div>
              <CardTitle className="text-2xl">My Orders</CardTitle>
              <p className="text-foreground/70">View your past orders and their status.</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pastOrders.map(order => (
              <OrderHistoryCard key={order.id} order={order} />
            ))}
          </div>
        </CardContent>
      </GlassCard>
    </div>
  );
}
