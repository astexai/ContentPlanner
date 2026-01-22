import { useState } from 'react';
import { Plus, Image, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ContentModal from '@/components/content/ContentModal';
import ContentTable from '@/components/content/ContentTable';
import { useContent, ContentItem } from '@/contexts/ContentContext';
import { useToast } from '@/hooks/use-toast';

const INSTA_POST_STATUS_OPTIONS = ['Not Designed', 'Designed', 'Not Posted', 'Posted'];

const InstaPostPlanner = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<ContentItem | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { instaPostContent, addInstaPostContent, updateInstaPostContent, deleteInstaPostContent, isLoading } = useContent();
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
        await updateInstaPostContent(editItem.id, data);
        toast({
          title: 'Content Updated',
          description: 'Your Instagram post idea has been updated successfully.',
        });
      } else {
        await addInstaPostContent(data);
        toast({
          title: 'Content Added',
          description: 'Your Instagram post idea has been added successfully.',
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
      await deleteInstaPostContent(id);
      toast({
        title: 'Content Deleted',
        description: 'Your Instagram post idea has been deleted.',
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
          <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
            <Image className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Insta Post Content Planner</h2>
            <p className="text-muted-foreground">Plan and manage your Instagram posts</p>
          </div>
        </div>
        <Button onClick={handleAdd} className="gap-2">
          <Plus className="w-4 h-4" />
          Add Content
        </Button>
      </div>

      <ContentTable
        items={instaPostContent}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <ContentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        editItem={editItem}
        statusOptions={INSTA_POST_STATUS_OPTIONS}
        title="Instagram Post"
        isSaving={isSaving}
      />
    </div>
  );
};

export default InstaPostPlanner;
