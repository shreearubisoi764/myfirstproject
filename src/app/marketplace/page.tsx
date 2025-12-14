import { ProductCard } from '@/components/marketplace/product-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const products = [
  { id: '1', name: 'Wheat Seeds', price: 15.99, imageId: 'wheat-seeds' },
  { id: '2', name: 'Organic Fertilizer', price: 25.50, imageId: 'organic-fertilizer' },
  { id: '3', name: 'Gardening Tools Set', price: 49.99, imageId: 'gardening-tools' },
  { id: '4', name: 'Tomato Seeds', price: 5.99, imageId: 'tomato-seeds' },
  { id: '5', name: 'Pesticide Sprayer', price: 22.00, imageId: 'pesticide-sprayer' },
  { id: '6', name: 'Corn Seeds', price: 12.99, imageId: 'corn-seeds' },
];

export default function MarketplacePage() {
    const productsWithImages = products.map(product => {
        const image = PlaceHolderImages.find(img => img.id === product.imageId);
        return { ...product, image };
    });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {productsWithImages.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
