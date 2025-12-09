import { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Offer } from '@/types/mall';
import { initialOffers, initialShops } from '@/data/mallData';
import { Tag, Plus, Edit2, Trash2, X, Upload, Image, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const AdminOffers = () => {
  const [offers, setOffers] = useState<Offer[]>(initialOffers);
  const [shops, setShops] = useState(initialShops);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOffer, setEditingOffer] = useState<Offer | null>(null);
  const [formData, setFormData] = useState<Partial<Offer & { customShopName?: string }>>({});
  const [isOtherShop, setIsOtherShop] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>('');
  const { toast } = useToast();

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

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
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

      const fetchedShops = shopsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as typeof initialShops;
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
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingOffer) {
        await updateDoc(doc(db, 'offers', editingOffer.id), formData);
        setOffers(offers.map(o => o.id === editingOffer.id ? { ...o, ...formData } as Offer : o));
        toast({ title: 'Offer updated successfully!' });
      } else {
        const docRef = await addDoc(collection(db, 'offers'), formData);
        setOffers([...offers, { id: docRef.id, ...formData } as Offer]);
        toast({ title: 'Offer added successfully!' });
      }
      closeModal();
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this offer?')) return;
    try {
      await deleteDoc(doc(db, 'offers', id));
      setOffers(offers.filter(o => o.id !== id));
      toast({ title: 'Offer deleted successfully!' });
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    }
  };

  const openModal = (offer?: Offer) => {
    if (offer) {
      setEditingOffer(offer);
      setFormData(offer);
      setImagePreview(offer.image || '');
      const shopExists = shops.some(s => s.id === offer.shopId);
      setIsOtherShop(!shopExists && !!offer.shopId);
    } else {
      setEditingOffer(null);
      setFormData({ shopId: shops[0]?.id || '1' });
      setImagePreview('');
      setIsOtherShop(false);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingOffer(null);
    setFormData({});
    setImagePreview('');
    setIsOtherShop(false);
  };

  const getShopName = (shopId: string) => {
    const shop = shops.find(s => s.id === shopId);
    return shop?.name || shopId || 'Unknown Shop';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Tag className="w-6 h-6 text-secondary" />
            Manage Offers
          </h1>
          <p className="text-muted-foreground">Create and manage promotional offers</p>
        </div>
        <Button onClick={() => openModal()} className="gradient-secondary text-secondary-foreground">
          <Plus className="w-4 h-4 mr-2" />
          Add Offer
        </Button>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-16 gap-3 bg-card rounded-2xl shadow-soft">
          <Loader2 className="w-8 h-8 text-secondary animate-spin" />
          <p className="text-muted-foreground">Loading offers...</p>
        </div>
      ) : offers.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 gap-3 bg-card rounded-2xl shadow-soft">
          <Tag className="w-12 h-12 text-muted-foreground/50" />
          <p className="text-muted-foreground">No offers found. Add your first offer!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {offers.map((offer) => (
            <div key={offer.id} className="bg-card rounded-2xl overflow-hidden shadow-soft">
              <div className="relative h-32">
                <img src={offer.image} alt={offer.title} className="w-full h-full object-cover" />
                <div className="absolute top-2 right-2 flex gap-2">
                  <Button size="sm" variant="secondary" onClick={() => openModal(offer)}>
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(offer.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="absolute bottom-2 left-2 px-3 py-1 rounded-full gradient-primary text-primary-foreground text-sm font-bold">
                  {offer.discount}
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs text-secondary font-medium mb-1">{getShopName(offer.shopId)}</p>
                <h3 className="font-semibold mb-1">{offer.title}</h3>
                <p className="text-sm text-muted-foreground mb-2">{offer.description}</p>
                <p className="text-xs text-muted-foreground">Valid till: {new Date(offer.validTill).toLocaleDateString('en-IN')}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 backdrop-blur-sm">
          <div className="bg-card rounded-2xl p-6 w-full max-w-md shadow-elevated animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">{editingOffer ? 'Edit Offer' : 'Add New Offer'}</h2>
              <button onClick={closeModal} className="p-2 hover:bg-muted rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>Title</Label>
                <Input value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} required />
              </div>
              <div>
                <Label>Description</Label>
                <Input value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} required />
              </div>
              <div>
                <Label>Shop</Label>
                <Select 
                  value={isOtherShop ? 'other' : formData.shopId} 
                  onValueChange={v => {
                    if (v === 'other') {
                      setIsOtherShop(true);
                      setFormData({...formData, shopId: ''});
                    } else {
                      setIsOtherShop(false);
                      setFormData({...formData, shopId: v});
                    }
                  }}
                >
                  <SelectTrigger><SelectValue placeholder="Select a shop" /></SelectTrigger>
                  <SelectContent>
                    {shops.map(s => (
                      <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                    ))}
                    <SelectItem value="other">Other (Write your own)</SelectItem>
                  </SelectContent>
                </Select>
                {isOtherShop && (
                  <Input 
                    className="mt-2"
                    value={formData.shopId || ''} 
                    onChange={e => setFormData({...formData, shopId: e.target.value})} 
                    placeholder="Enter shop name"
                    required
                  />
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Discount</Label>
                  <Input value={formData.discount || ''} onChange={e => setFormData({...formData, discount: e.target.value})} placeholder="50%" required />
                </div>
                <div>
                  <Label>Valid Till</Label>
                  <Input type="date" value={formData.validTill || ''} onChange={e => setFormData({...formData, validTill: e.target.value})} required />
                </div>
              </div>
              <div>
                <Label>Offer Image</Label>
                <div className="space-y-3">
                  {/* Image Preview */}
                  {imagePreview && (
                    <div className="relative w-full h-32 rounded-xl overflow-hidden bg-muted">
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => { setImagePreview(''); setFormData({ ...formData, image: '' }); }}
                        className="absolute top-2 right-2 p-1 bg-destructive text-destructive-foreground rounded-full hover:bg-destructive/80"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                  
                  {/* Upload Button */}
                  <label className="flex items-center justify-center gap-2 p-4 border-2 border-dashed border-muted-foreground/30 rounded-xl cursor-pointer hover:border-secondary hover:bg-muted/50 transition-colors">
                    <Upload className="w-5 h-5 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                  
                  {/* OR URL Input */}
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-px bg-border" />
                    <span className="text-xs text-muted-foreground">or paste URL</span>
                    <div className="flex-1 h-px bg-border" />
                  </div>
                  <div className="flex gap-2">
                    <Input 
                      value={formData.image?.startsWith('data:') ? '' : formData.image || ''} 
                      onChange={e => { setFormData({...formData, image: e.target.value}); setImagePreview(e.target.value); }}
                      placeholder="https://example.com/image.jpg"
                    />
                    {formData.image && !formData.image.startsWith('data:') && (
                      <Button type="button" size="icon" variant="outline" onClick={() => setImagePreview(formData.image || '')}>
                        <Image className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <Button type="button" variant="outline" onClick={closeModal} className="flex-1">Cancel</Button>
                <Button type="submit" className="flex-1 gradient-secondary text-secondary-foreground">
                  {editingOffer ? 'Update' : 'Add'} Offer
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOffers;
