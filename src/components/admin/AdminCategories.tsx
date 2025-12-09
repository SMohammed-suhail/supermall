import { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Category } from '@/types/mall';
import { initialCategories } from '@/data/mallData';
import { Grid3X3, Plus, Edit2, Trash2, X, Search, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const EMOJI_OPTIONS = [
  '📱', '👔', '🍔', '🎬', '🎮', '📚', '💄', '👟', '💎', '🏠',
  '🛒', '☕', '🍕', '🎁', '👜', '⌚', '🎧', '🖥️', '📷', '🎵',
  '🏋️', '💊', '🧸', '🌸', '🎨', '✈️', '🚗', '🎂', '🍦', '🥤'
];

const COLOR_OPTIONS = [
  { name: 'Orange', value: 'hsl(16, 85%, 55%)' },
  { name: 'Blue', value: 'hsl(210, 85%, 55%)' },
  { name: 'Green', value: 'hsl(142, 70%, 45%)' },
  { name: 'Purple', value: 'hsl(270, 70%, 55%)' },
  { name: 'Pink', value: 'hsl(330, 80%, 60%)' },
  { name: 'Teal', value: 'hsl(180, 70%, 45%)' },
  { name: 'Red', value: 'hsl(0, 75%, 55%)' },
  { name: 'Yellow', value: 'hsl(45, 90%, 50%)' },
];

const AdminCategories = () => {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState<Partial<Category>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const { toast } = useToast();

  const filteredCategories = categories.filter(c => 
    c && c.name && (
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.icon && c.icon.includes(searchQuery))
    )
  );

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setIsLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'categories'));
      const validCategories: Category[] = [];
      const invalidDocIds: string[] = [];
      
      querySnapshot.docs.forEach(docSnapshot => {
        const data = docSnapshot.data();
        // Check if category has all required fields
        if (data.name && data.icon && data.color) {
          validCategories.push({ id: docSnapshot.id, ...data } as Category);
        } else {
          // Mark invalid categories for deletion
          invalidDocIds.push(docSnapshot.id);
        }
      });
      
      // Clean up invalid categories from Firestore
      if (invalidDocIds.length > 0) {
        console.log(`Cleaning up ${invalidDocIds.length} invalid categories...`);
        await Promise.all(invalidDocIds.map(id => deleteDoc(doc(db, 'categories', id))));
        toast({ title: `Cleaned up ${invalidDocIds.length} invalid categories` });
      }
      
      const firestoreIds = validCategories.map(c => c.id);
      const mergedCategories = [
        ...validCategories,
        ...initialCategories.filter(c => !firestoreIds.includes(c.id))
      ];
      setCategories(mergedCategories);
    } catch (error) {
      console.log('Using initial data');
      setCategories(initialCategories);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingCategory) {
        await updateDoc(doc(db, 'categories', editingCategory.id), formData);
        setCategories(categories.map(c => c.id === editingCategory.id ? { ...c, ...formData } as Category : c));
        toast({ title: 'Category updated successfully!' });
      } else {
        const categoryData = { name: formData.name, icon: formData.icon, color: formData.color };
        const docRef = await addDoc(collection(db, 'categories'), categoryData);
        const newCategory = { ...categoryData, id: docRef.id } as Category;
        setCategories([...categories, newCategory]);
        toast({ title: 'Category added successfully!' });
      }
      closeModal();
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this category?')) return;
    try {
      await deleteDoc(doc(db, 'categories', id));
      setCategories(categories.filter(c => c.id !== id));
      toast({ title: 'Category deleted successfully!' });
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    }
  };

  const openModal = (category?: Category) => {
    if (category) {
      setEditingCategory(category);
      setFormData(category);
    } else {
      setEditingCategory(null);
      setFormData({ color: 'hsl(16, 85%, 55%)' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
    setFormData({});
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Grid3X3 className="w-6 h-6 text-secondary" />
            Manage Categories
          </h1>
          <p className="text-muted-foreground">Organize shops by categories</p>
        </div>
        <Button onClick={() => openModal()} className="gradient-secondary text-secondary-foreground">
          <Plus className="w-4 h-4 mr-2" />
          Add Category
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search categories..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-16 gap-3 bg-card rounded-2xl shadow-soft">
          <Loader2 className="w-8 h-8 text-secondary animate-spin" />
          <p className="text-muted-foreground">Loading categories...</p>
        </div>
      ) : filteredCategories.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground bg-card rounded-2xl shadow-soft">
          {searchQuery ? `No categories found matching "${searchQuery}"` : 'No categories found. Add your first category!'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <div key={category.id} className="bg-card rounded-2xl p-6 shadow-soft hover:shadow-elevated transition-all">
              <div className="flex items-start justify-between mb-4">
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl"
                  style={{ backgroundColor: `${category.color}20` }}
                >
                  {category.icon}
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => openModal(category)}>
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(category.id)} className="text-destructive hover:text-destructive">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl">{category.icon}</span>
                <h3 className="text-lg font-semibold">{category.name}</h3>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: category.color }} />
                <p className="text-sm text-muted-foreground">{category.color}</p>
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
              <h2 className="text-xl font-bold">{editingCategory ? 'Edit Category' : 'Add New Category'}</h2>
              <button onClick={closeModal} className="p-2 hover:bg-muted rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>Category Name</Label>
                <Input value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} required />
              </div>
              <div>
                <Label>Icon (Emoji)</Label>
                <div className="grid grid-cols-10 gap-2 p-3 bg-muted rounded-xl mb-2">
                  {EMOJI_OPTIONS.map(emoji => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setFormData({...formData, icon: emoji})}
                      className={`text-xl p-2 rounded-lg hover:bg-background transition-colors ${formData.icon === emoji ? 'bg-background ring-2 ring-secondary' : ''}`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
                <Input 
                  value={formData.icon || ''} 
                  onChange={e => setFormData({...formData, icon: e.target.value})} 
                  placeholder="Or type custom emoji"
                />
              </div>
              <div>
                <Label>Color</Label>
                <div className="grid grid-cols-4 gap-2 p-3 bg-muted rounded-xl mb-2">
                  {COLOR_OPTIONS.map(color => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => setFormData({...formData, color: color.value})}
                      className={`flex items-center gap-2 p-2 rounded-lg hover:bg-background transition-colors ${formData.color === color.value ? 'bg-background ring-2 ring-secondary' : ''}`}
                    >
                      <div className="w-5 h-5 rounded-full" style={{ backgroundColor: color.value }} />
                      <span className="text-xs">{color.name}</span>
                    </button>
                  ))}
                </div>
                <Input 
                  value={formData.color || ''} 
                  onChange={e => setFormData({...formData, color: e.target.value})} 
                  placeholder="Or enter custom HSL"
                />
              </div>
              {formData.icon && formData.color && (
                <div className="p-4 bg-muted rounded-xl">
                  <Label className="text-xs text-muted-foreground mb-2 block">Preview</Label>
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                      style={{ backgroundColor: `${formData.color}20` }}
                    >
                      {formData.icon}
                    </div>
                    <span className="font-semibold">{formData.name || 'Category Name'}</span>
                  </div>
                </div>
              )}
              <div className="flex gap-3 pt-4">
                <Button type="button" variant="outline" onClick={closeModal} className="flex-1">Cancel</Button>
                <Button type="submit" className="flex-1 gradient-secondary text-secondary-foreground">
                  {editingCategory ? 'Update' : 'Add'} Category
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCategories;
