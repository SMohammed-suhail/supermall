import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Floor, Shop } from '@/types/mall';
import { initialFloors, initialShops } from '@/data/mallData';
import { Layers, ChevronDown, ChevronUp, Store } from 'lucide-react';
import { cn } from '@/lib/utils';

const FloorsPage = () => {
  const [floors, setFloors] = useState<Floor[]>(initialFloors);
  const [shops, setShops] = useState<Shop[]>(initialShops);
  const [expandedFloor, setExpandedFloor] = useState<number | null>(1);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [floorsSnapshot, shopsSnapshot] = await Promise.all([
          getDocs(collection(db, 'floors')),
          getDocs(collection(db, 'shops'))
        ]);
        
        const fetchedFloors = floorsSnapshot.docs.map(doc => ({ ...doc.data() } as Floor));
        const firestoreFloorIds = fetchedFloors.map(f => f.id);
        const mergedFloors = [
          ...fetchedFloors,
          ...initialFloors.filter(f => !firestoreFloorIds.includes(f.id))
        ];
        setFloors(mergedFloors);

        const fetchedShops = shopsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Shop[];
        const firestoreShopIds = fetchedShops.map(s => s.id);
        const mergedShops = [
          ...fetchedShops,
          ...initialShops.filter(s => !firestoreShopIds.includes(s.id))
        ];
        setShops(mergedShops);
      } catch (error) {
        console.log('Using initial data');
        setFloors(initialFloors);
        setShops(initialShops);
      }
    };
    fetchData();
  }, []);

  const getShopDetails = (shopIds: string[]) => {
    return shops.filter(shop => shopIds.includes(shop.id));
  };

  const floorColors = [
    'from-primary to-primary/80',
    'from-secondary to-secondary/80',
    'from-accent to-accent/80',
    'from-destructive/70 to-destructive/50',
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Layers className="w-6 h-6 text-primary" />
          Floor Guide
        </h1>
        <p className="text-muted-foreground">Navigate through our 4 floors</p>
      </div>

      {/* Floor Visualization */}
      <div className="bg-card rounded-2xl p-6 shadow-soft">
        <div className="flex flex-col-reverse gap-4">
          {floors.map((floor, index) => {
            const floorShops = getShopDetails(floor.shops);
            const isExpanded = expandedFloor === floor.id;
            
            return (
              <div 
                key={floor.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <button
                  onClick={() => setExpandedFloor(isExpanded ? null : floor.id)}
                  className={cn(
                    'w-full p-4 rounded-xl flex items-center justify-between transition-all duration-300',
                    'bg-gradient-to-r',
                    floorColors[index % floorColors.length],
                    'text-primary-foreground hover:opacity-90'
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary-foreground/20 flex items-center justify-center font-bold text-xl">
                      {floor.id}
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold">{floor.name}</h3>
                      <p className="text-primary-foreground/80 text-sm">{floor.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm bg-primary-foreground/20 px-3 py-1 rounded-full">
                      {floorShops.length} shops
                    </span>
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>
                
                {isExpanded && (
                  <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 animate-fade-in">
                    {floorShops.map(shop => (
                      <div 
                        key={shop.id}
                        className="flex items-center gap-3 p-3 bg-muted rounded-xl"
                      >
                        <img 
                          src={shop.image} 
                          alt={shop.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-medium text-sm">{shop.name}</p>
                          <p className="text-xs text-muted-foreground">{shop.timing}</p>
                        </div>
                      </div>
                    ))}
                    {floorShops.length === 0 && (
                      <div className="col-span-2 text-center py-4 text-muted-foreground text-sm">
                        <Store className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        No shops listed yet
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="bg-card rounded-2xl p-6 shadow-soft">
        <h3 className="font-semibold mb-4">Floor Overview</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {floors.map((floor, index) => (
            <div key={floor.id} className="text-center">
              <div 
                className={cn(
                  'w-full h-2 rounded-full bg-gradient-to-r mb-2',
                  floorColors[index % floorColors.length]
                )}
              />
              <p className="text-sm font-medium">{floor.name}</p>
              <p className="text-xs text-muted-foreground">{floor.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FloorsPage;
