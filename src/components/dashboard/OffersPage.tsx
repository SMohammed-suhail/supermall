import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Offer, Shop } from '@/types/mall';
import { initialOffers, initialShops } from '@/data/mallData';
import { Tag, Calendar, Percent } from 'lucide-react';

const OffersPage = () => {
  const [offers, setOffers] = useState<Offer[]>(initialOffers);
  const [shops, setShops] = useState<Shop[]>(initialShops);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [offersSnapshot, shopsSnapshot] = await Promise.all([
          getDocs(collection(db, 'offers')),
          getDocs(collection(db, 'shops'))
        ]);
        
        const fetchedOffers = offersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Offer));
        const firestoreOfferIds = fetchedOffers.map(o => o.id);
        const mergedOffers = [
          ...fetchedOffers,
          ...initialOffers.filter(o => !firestoreOfferIds.includes(o.id))
        ];
        setOffers(mergedOffers);

        const fetchedShops = shopsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Shop[];
        const firestoreShopIds = fetchedShops.map(s => s.id);
        const mergedShops = [
          ...fetchedShops,
          ...initialShops.filter(s => !firestoreShopIds.includes(s.id))
        ];
        setShops(mergedShops);
      } catch (error) {
        console.log('Using initial data');
        setOffers(initialOffers);
        setShops(initialShops);
      }
    };
    fetchData();
  }, []);

  const getShopName = (shopId: string) => {
    const shop = shops.find(s => s.id === shopId);
    return shop?.name || 'Unknown Shop';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Tag className="w-6 h-6 text-primary" />
          Hot Offers
        </h1>
        <p className="text-muted-foreground">Don't miss out on these amazing deals!</p>
      </div>

      {/* Featured Offer */}
      {offers[0] && (
        <div className="relative rounded-3xl overflow-hidden h-64 md:h-80 group">
          <img 
            src={offers[0].image} 
            alt={offers[0].title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-bold mb-3">
              <Percent className="w-4 h-4" />
              {offers[0].discount} OFF
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-2">{offers[0].title}</h2>
            <p className="text-primary-foreground/80 mb-2">{offers[0].description}</p>
            <p className="text-primary-foreground/60 text-sm flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Valid till {new Date(offers[0].validTill).toLocaleDateString('en-IN')}
            </p>
          </div>
        </div>
      )}

      {/* All Offers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {offers.slice(1).map((offer, index) => (
          <div 
            key={offer.id}
            className="bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 group"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="relative h-40 overflow-hidden">
              <img 
                src={offer.image} 
                alt={offer.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full gradient-primary text-primary-foreground text-sm font-bold">
                {offer.discount}
              </div>
            </div>
            
            <div className="p-5">
              <p className="text-xs text-primary font-medium mb-1">{getShopName(offer.shopId)}</p>
              <h3 className="text-lg font-semibold mb-2">{offer.title}</h3>
              <p className="text-muted-foreground text-sm mb-3">{offer.description}</p>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                Valid till {new Date(offer.validTill).toLocaleDateString('en-IN')}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OffersPage;
