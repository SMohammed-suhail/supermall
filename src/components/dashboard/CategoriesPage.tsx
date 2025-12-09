import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Category, Shop } from '@/types/mall';
import { initialCategories, initialShops } from '@/data/mallData';
import { Grid3X3 } from 'lucide-react';

const CategoriesPage = () => {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [shops, setShops] = useState<Shop[]>(initialShops);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesSnapshot, shopsSnapshot] = await Promise.all([
          getDocs(collection(db, 'categories')),
          getDocs(collection(db, 'shops'))
        ]);
        
        const fetchedCategories = categoriesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Category));
        const firestoreCatIds = fetchedCategories.map(c => c.id);
        const mergedCategories = [
          ...fetchedCategories,
          ...initialCategories.filter(c => !firestoreCatIds.includes(c.id))
        ];
        setCategories(mergedCategories);

        const fetchedShops = shopsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Shop[];
        const firestoreShopIds = fetchedShops.map(s => s.id);
        const mergedShops = [
          ...fetchedShops,
          ...initialShops.filter(s => !firestoreShopIds.includes(s.id))
        ];
        setShops(mergedShops);
      } catch (error) {
        console.log('Using initial data');
        setCategories(initialCategories);
        setShops(initialShops);
      }
    };
    fetchData();
  }, []);

  const getShopsByCategory = (categoryId: string) => {
    return shops.filter(shop => shop.category === categoryId);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Grid3X3 className="w-6 h-6 text-primary" />
          Shop by Category
        </h1>
        <p className="text-muted-foreground">Find exactly what you're looking for</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category, index) => {
          const categoryShops = getShopsByCategory(category.id);
          
          return (
            <div 
              key={category.id}
              className="bg-card rounded-2xl p-6 shadow-soft hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${category.color}20` }}
              >
                {category.icon}
              </div>
              
              <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
              <p className="text-muted-foreground text-sm mb-4">
                {categoryShops.length} {categoryShops.length === 1 ? 'store' : 'stores'}
              </p>
              
              {categoryShops.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Featured Stores</p>
                  <div className="flex flex-wrap gap-2">
                    {categoryShops.slice(0, 3).map(shop => (
                      <span 
                        key={shop.id}
                        className="px-3 py-1 bg-muted rounded-full text-xs font-medium"
                      >
                        {shop.name}
                      </span>
                    ))}
                    {categoryShops.length > 3 && (
                      <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                        +{categoryShops.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategoriesPage;
