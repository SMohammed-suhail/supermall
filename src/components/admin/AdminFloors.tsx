import { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Floor } from '@/types/mall';
import { initialFloors, initialShops } from '@/data/mallData';
import { Layers, Edit2, X, Plus, Trash2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';

type FloorWithDocId = Floor & { docId?: string };

const AdminFloors = () => {
  const [floors, setFloors] = useState<FloorWithDocId[]>([]);
  const [shops, setShops] = useState(initialShops);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFloor, setEditingFloor] = useState<FloorWithDocId | null>(null);
  const [formData, setFormData] = useState<Partial<Floor>>({});
  const { toast } = useToast();

  useEffect(() => {
    fetchFloors();
    fetchShops();
  }, []);

  const fetchShops = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'shops'));
      const fetchedShops = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as typeof initialShops;
      // Merge Firestore shops with initial shops
      const firestoreIds = fetchedShops.map(s => s.id);
      const mergedShops = [
        ...fetchedShops,
        ...initialShops.filter(s => !firestoreIds.includes(s.id))
      ];
      setShops(mergedShops);
    } catch (error) {
      console.log('Using initial shops data');
      setShops(initialShops);
    }
  };

  const fetchFloors = async () => {
    setIsLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'floors'));
      const fetchedFloors = querySnapshot.docs.map(doc => ({ 
        docId: doc.id, 
        ...doc.data() 
      } as Floor & { docId: string }));
      // Merge Firestore floors with initial floors
      const firestoreIds = fetchedFloors.map(f => f.id);
      const mergedFloors = [
        ...fetchedFloors,
        ...initialFloors.filter(f => !firestoreIds.includes(f.id))
      ];
      setFloors(mergedFloors);
    } catch (error) {
      console.log('Using initial data');
      setFloors(initialFloors);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingFloor && editingFloor.docId) {
        await updateDoc(doc(db, 'floors', editingFloor.docId), formData);
        setFloors(floors.map(f => f.id === editingFloor.id ? { ...f, ...formData } as FloorWithDocId : f));
        toast({ title: 'Floor updated successfully!' });
      } else {
        const newId = Math.max(...floors.map(f => f.id), 0) + 1;
        const newFloor = { ...formData, id: newId, shops: formData.shops || [] } as Floor;
        const docRef = await addDoc(collection(db, 'floors'), newFloor);
        setFloors([...floors, { ...newFloor, docId: docRef.id }]);
        toast({ title: 'Floor added successfully!' });
      }
      closeModal();
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    }
  };

  const handleDelete = async (floor: FloorWithDocId) => {
    if (!confirm('Are you sure you want to delete this floor?')) return;
    try {
      if (floor.docId) {
        await deleteDoc(doc(db, 'floors', floor.docId));
      }
      setFloors(floors.filter(f => f.id !== floor.id));
      toast({ title: 'Floor deleted successfully!' });
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    }
  };

  const openModal = (floor?: Floor) => {
    if (floor) {
      setEditingFloor(floor);
      setFormData(floor);
    } else {
      setEditingFloor(null);
      setFormData({ name: '', description: '', shops: [] });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingFloor(null);
    setFormData({});
  };

  const toggleShop = (shopId: string) => {
    const currentShops = formData.shops || [];
    if (currentShops.includes(shopId)) {
      setFormData({ ...formData, shops: currentShops.filter(id => id !== shopId) });
    } else {
      setFormData({ ...formData, shops: [...currentShops, shopId] });
    }
  };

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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Layers className="w-6 h-6 text-secondary" />
            Manage Floors
          </h1>
          <p className="text-muted-foreground">Configure floor details and shop assignments</p>
        </div>
        <Button onClick={() => openModal()} className="gradient-secondary text-secondary-foreground">
          <Plus className="w-4 h-4 mr-2" />
          Add Floor
        </Button>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-16 gap-3 bg-card rounded-2xl shadow-soft">
          <Loader2 className="w-8 h-8 text-secondary animate-spin" />
          <p className="text-muted-foreground">Loading floors...</p>
        </div>
      ) : floors.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 gap-3 bg-card rounded-2xl shadow-soft">
          <Layers className="w-12 h-12 text-muted-foreground/50" />
          <p className="text-muted-foreground">No floors found. Add your first floor!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {floors.map((floor, index) => {
            const floorShops = getShopDetails(floor.shops);
            
            return (
              <div key={floor.id} className="bg-card rounded-2xl overflow-hidden shadow-soft">
                <div className={`p-4 bg-gradient-to-r ${floorColors[index % floorColors.length]} text-primary-foreground flex items-center justify-between`}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center font-bold text-xl">
                      {floor.id}
                    </div>
                    <div>
                      <h3 className="font-semibold">{floor.name}</h3>
                      <p className="text-primary-foreground/80 text-sm">{floor.description}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="secondary" 
                      onClick={() => openModal(floor)}
                      className="bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground border-0"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="secondary" 
                      onClick={() => handleDelete(floor)}
                      className="bg-primary-foreground/20 hover:bg-destructive/80 text-primary-foreground border-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="p-4">
                  <p className="text-sm font-medium text-muted-foreground mb-3">
                    {floorShops.length} shops on this floor
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {floorShops.map(shop => (
                      <div key={shop.id} className="flex items-center gap-2 px-3 py-2 bg-muted rounded-lg">
                        <img src={shop.image || '/placeholder.svg'} alt={shop.name} className="w-6 h-6 rounded object-cover" />
                        <span className="text-sm font-medium">{shop.name}</span>
                      </div>
                    ))}
                    {floorShops.length === 0 && (
                      <p className="text-sm text-muted-foreground">No shops assigned yet</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 backdrop-blur-sm">
          <div className="bg-card rounded-2xl p-6 w-full max-w-md shadow-elevated animate-scale-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">{editingFloor ? `Edit ${editingFloor.name}` : 'Add New Floor'}</h2>
              <button onClick={closeModal} className="p-2 hover:bg-muted rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>Floor Name</Label>
                <Input value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g., Ground Floor" required />
              </div>
              <div>
                <Label>Description</Label>
                <Input value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="e.g., Fashion & Lifestyle" required />
              </div>
              <div>
                <Label className="mb-3 block">Assign Shops</Label>
                <div className="space-y-2 max-h-48 overflow-y-auto p-3 bg-muted rounded-xl">
                  {shops.map(shop => (
                    <div key={shop.id} className="flex items-center gap-3">
                      <Checkbox
                        id={shop.id}
                        checked={formData.shops?.includes(shop.id)}
                        onCheckedChange={() => toggleShop(shop.id)}
                      />
                      <label htmlFor={shop.id} className="flex items-center gap-2 cursor-pointer">
                        <img src={shop.image} alt={shop.name} className="w-8 h-8 rounded object-cover" />
                        <span className="text-sm">{shop.name}</span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <Button type="button" variant="outline" onClick={closeModal} className="flex-1">Cancel</Button>
                <Button type="submit" className="flex-1 gradient-secondary text-secondary-foreground">
                  {editingFloor ? 'Update' : 'Add'} Floor
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminFloors;
