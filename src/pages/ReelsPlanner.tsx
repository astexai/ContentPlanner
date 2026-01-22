import { useState } from 'react';
import { Plus, Film, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ContentModal from '@/components/content/ContentModal';
import ContentTable from '@/components/content/ContentTable';
import { useContent, ContentItem } from '@/contexts/ContentContext';
import { useToast } from '@/hooks/use-toast';

const REELS_STATUS_OPTIONS = ['Not Created', 'Created', 'Not Published', 'Published'];

const ReelsPlanner = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<ContentItem | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { reelsContent, addReelsContent, updateReelsContent, deleteReelsContent, isLoading } = useContent();
  const { toast } = useToast();

  const handleAdd = () => {
    setEditItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item: ContentItem) => {
    setEditItem(item);
    setIsModalOpen(true);
  };

  const handleSave = async (data: Omit<ContentItem, 'id' | 'createdDate'>) => {
    setIsSaving(true);
    try {
      if (editItem) {
        await updateReelsContent(editItem.id, data);
        toast({
          title: 'Idea Updated',
          description: 'Your Reels content idea has been updated successfully.',
        });
      } else {
        await addReelsContent(data);
        toast({
          title: 'Idea Added',
          description: 'Your Reels content idea has been added successfully.',
        });
      }
      setIsModalOpen(false);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save content. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteReelsContent(id);
      toast({
        title: 'Idea Deleted',
        description: 'Your Reels content idea has been deleted.',
        variant: 'destructive',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete content. Please try again.',
        variant: 'destructive',
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center">
            <Film className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Reels Content Planner</h2>
            <p className="text-muted-foreground">Plan and manage your Instagram Reels</p>
          </div>
        </div>
        <Button onClick={handleAdd} className="gap-2">
          <Plus className="w-4 h-4" />
          Add Idea
        </Button>
      </div>

      <ContentTable
        items={reelsContent}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <ContentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        editItem={editItem}
        statusOptions={REELS_STATUS_OPTIONS}
        title="Reels Idea"
        isSaving={isSaving}
      />
    </div>
  );
};

export default ReelsPlanner;
