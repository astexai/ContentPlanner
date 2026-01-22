import { useState } from 'react';
import { Plus, Lightbulb, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import IdeaCard from '@/components/content/IdeaCard';
import IdeaModal from '@/components/content/IdeaModal';
import { useContent, GeneralIdea } from '@/contexts/ContentContext';
import { useToast } from '@/hooks/use-toast';

const GeneralIdeas = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<GeneralIdea | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { generalIdeas, addGeneralIdea, updateGeneralIdea, deleteGeneralIdea, isLoading } = useContent();
  const { toast } = useToast();

  const handleAdd = () => {
    setEditItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (idea: GeneralIdea) => {
    setEditItem(idea);
    setIsModalOpen(true);
  };

  const handleSave = async (data: Omit<GeneralIdea, 'id'>) => {
    setIsSaving(true);
    try {
      if (editItem) {
        await updateGeneralIdea(editItem.id, data);
        toast({
          title: 'Idea Updated',
          description: 'Your idea has been updated successfully.',
        });
      } else {
        await addGeneralIdea(data);
        toast({
          title: 'Idea Added',
          description: 'Your idea has been added successfully.',
        });
      }
      setIsModalOpen(false);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save idea. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteGeneralIdea(id);
      toast({
        title: 'Idea Deleted',
        description: 'Your idea has been deleted.',
        variant: 'destructive',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete idea. Please try again.',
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
          <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center">
            <Lightbulb className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">General Ideas</h2>
            <p className="text-muted-foreground">Capture and organize your content ideas</p>
          </div>
        </div>
        <Button onClick={handleAdd} className="gap-2">
          <Plus className="w-4 h-4" />
          Add Idea
        </Button>
      </div>

      {generalIdeas.length === 0 ? (
        <div className="text-center py-12 bg-card rounded-lg border border-border">
          <Lightbulb className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No ideas yet. Click "Add Idea" to capture your first thought!</p>
        </div>
      ) : (
        <div className="masonry-grid">
          {generalIdeas.map((idea) => (
            <IdeaCard
              key={idea.id}
              idea={idea}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <IdeaModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        editItem={editItem}
        isSaving={isSaving}
      />
    </div>
  );
};

export default GeneralIdeas;
