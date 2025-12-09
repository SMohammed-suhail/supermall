import { useState, useEffect, useRef } from 'react';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Shop } from '@/types/mall';
import { initialShops, initialCategories, initialFloors } from '@/data/mallData';
import { Store, Plus, Edit2, Trash2, X, Upload, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const AdminShops = () => {
  const [shops, setShops] = useState<Shop[]>(initialShops);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingShop, setEditingShop] = useState<Shop | null>(null);
  const [formData, setFormData] = useState<Partial<Shop>>({});
  const [imagePreview, setImagePreview] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    fetchShops();
  }, []);

  const fetchShops = async () => {
    setIsLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'shops'));
      const fetchedShops = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Shop));
      // Merge Firestore shops with initial shops (Firestore takes priority)
      const firestoreIds = fetchedShops.map(s => s.id);
      const mergedShops = [
        ...fetchedShops,
        ...initialShops.filter(s => !firestoreIds.includes(s.id))
      ];
      setShops(mergedShops);
    } catch (error) {
      console.log('Using initial data');
      setShops(initialShops);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingShop) {
        await updateDoc(doc(db, 'shops', editingShop.id), formData);
        setShops(shops.map(s => s.id === editingShop.id ? { ...s, ...formData } as Shop : s));
        toast({ title: 'Shop updated successfully!' });
      } else {
        const docRef = await addDoc(collection(db, 'shops'), formData);
        setShops([...shops, { id: docRef.id, ...formData } as Shop]);
        toast({ title: 'Shop added successfully!' });
      }
      closeModal();
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this shop?')) return;
    try {
      await deleteDoc(doc(db, 'shops', id));
      setShops(shops.filter(s => s.id !== id));
      toast({ title: 'Shop deleted successfully!' });
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({ title: 'Error', description: 'Image size must be less than 5MB', variant: 'destructive' });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setFormData({ ...formData, image: base64 });
        setImagePreview(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const openModal = (shop?: Shop) => {
    if (shop) {
      setEditingShop(shop);
      setFormData(shop);
      setImagePreview(shop.image || '');
    } else {
      setEditingShop(null);
      setFormData({ floor: 1, category: 'electronics' });
      setImagePreview('');
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingShop(null);
    setFormData({});
    setImagePreview('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Store className="w-6 h-6 text-secondary" />
            Manage Shops
          </h1>
          <p className="text-muted-foreground">Add, edit, or remove shop listings</p>
        </div>
        <Button onClick={() => openModal()} className="gradient-secondary text-secondary-foreground">
          <Plus className="w-4 h-4 mr-2" />
          Add Shop
        </Button>
      </div>

      <div className="bg-card rounded-2xl shadow-soft overflow-hidden">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <Loader2 className="w-8 h-8 text-secondary animate-spin" />
            <p className="text-muted-foreground">Loading shops...</p>
          </div>
        ) : shops.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <Store className="w-12 h-12 text-muted-foreground/50" />
            <p className="text-muted-foreground">No shops found. Add your first shop!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium">Shop</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Category</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Floor</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Timing</th>
                  <th className="px-4 py-3 text-right text-sm font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {shops.map((shop) => (
                  <tr key={shop.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={shop.image || '/placeholder.svg'} alt={shop.name} className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <p className="font-medium">{shop.name}</p>
                          <p className="text-xs text-muted-foreground">{(shop.description || '').slice(0, 30)}...</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 capitalize text-sm">{shop.category}</td>
                    <td className="px-4 py-3 text-sm">Floor {shop.floor}</td>
                    <td className="px-4 py-3 text-sm">{shop.timing}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => openModal(shop)}>
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDelete(shop.id)} className="text-destructive hover:text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 backdrop-blur-sm">
          <div className="bg-card rounded-2xl p-6 w-full max-w-md shadow-elevated animate-scale-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">{editingShop ? 'Edit Shop' : 'Add New Shop'}</h2>
              <button onClick={closeModal} className="p-2 hover:bg-muted rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>Shop Name</Label>
                <Input value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} required />
              </div>
              <div>
                <Label>Description</Label>
                <Input value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} required />
              </div>
              <div>
                <Label>Shop Image</Label>
                <div className="space-y-3">
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Image
                    </Button>
                  </div>
                  <div className="text-xs text-muted-foreground">Or enter image URL:</div>
                  <Input 
                    value={formData.image || ''} 
                    onChange={e => {
                      setFormData({...formData, image: e.target.value});
                      setImagePreview(e.target.value);
                    }} 
                    placeholder="https://example.com/image.jpg"
                  />
                  {imagePreview && (
                    <div className="relative">
                      <img 
                        src={imagePreview} 
                        alt="Preview" 
                        className="w-full h-32 object-cover rounded-lg border border-border"
                        onError={() => setImagePreview('')}
                      />
                    </div>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Category</Label>
                  <Select value={formData.category} onValueChange={v => setFormData({...formData, category: v})}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {initialCategories.map(c => (
                        <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Floor</Label>
                  <Select value={String(formData.floor)} onValueChange={v => setFormData({...formData, floor: Number(v)})}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {initialFloors.map(f => (
                        <SelectItem key={f.id} value={String(f.id)}>{f.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label>Timing</Label>
                <Input value={formData.timing || ''} onChange={e => setFormData({...formData, timing: e.target.value})} placeholder="10:00 AM - 10:00 PM" required />
              </div>
              <div>
                <Label>Contact</Label>
                <Input value={formData.contact || ''} onChange={e => setFormData({...formData, contact: e.target.value})} placeholder="+91 98765 43210" required />
              </div>
              <div className="flex gap-3 pt-4">
                <Button type="button" variant="outline" onClick={closeModal} className="flex-1">Cancel</Button>
                <Button type="submit" className="flex-1 gradient-secondary text-secondary-foreground">
                  {editingShop ? 'Update' : 'Add'} Shop
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminShops;
