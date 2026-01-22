import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { CalendarIcon, Clock, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { ContentItem } from '@/contexts/ContentContext';

interface ContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Omit<ContentItem, 'id' | 'createdDate'>) => void | Promise<void>;
  editItem?: ContentItem | null;
  statusOptions: string[];
  title: string;
  isSaving?: boolean;
}

const ContentModal = ({ isOpen, onClose, onSave, editItem, statusOptions, title, isSaving = false }: ContentModalProps) => {
  const [formData, setFormData] = useState({
    title: '',
    script: '',
    postingDate: '',
    postingTime: '',
    status: statusOptions[0],
  });
  const [date, setDate] = useState<Date | undefined>();

  useEffect(() => {
    if (editItem) {
      setFormData({
        title: editItem.title,
        script: editItem.script,
        postingDate: editItem.postingDate,
        postingTime: editItem.postingTime,
        status: editItem.status,
      });
      setDate(editItem.postingDate ? new Date(editItem.postingDate) : undefined);
    } else {
      setFormData({
        title: '',
        script: '',
        postingDate: '',
        postingTime: '',
        status: statusOptions[0],
      });
      setDate(undefined);
    }
  }, [editItem, statusOptions, isOpen]);

  const handleDateSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate);
    if (selectedDate) {
      setFormData(prev => ({ ...prev, postingDate: format(selectedDate, 'yyyy-MM-dd') }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave(formData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{editItem ? 'Edit' : 'Add'} {title}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Topic/Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Enter topic or title"
              required
              disabled={isSaving}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="script">Script (Additional)</Label>
            <Textarea
              id="script"
              value={formData.script}
              onChange={(e) => setFormData(prev => ({ ...prev, script: e.target.value }))}
              placeholder="Enter your script or notes..."
              className="min-h-[120px]"
              disabled={isSaving}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Posting Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full justify-start text-left font-normal',
                      !date && 'text-muted-foreground'
                    )}
                    disabled={isSaving}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, 'PPP') : 'Pick a date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={handleDateSelect}
                    initialFocus
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label htmlFor="postingTime">Posting Time</Label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="postingTime"
                  type="time"
                  value={formData.postingTime}
                  onChange={(e) => setFormData(prev => ({ ...prev, postingTime: e.target.value }))}
                  className="pl-10"
                  disabled={isSaving}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Status</Label>
            <Select
              value={formData.status}
              onValueChange={(value) => setFormData(prev => ({ ...prev, status: value }))}
              disabled={isSaving}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={isSaving}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSaving}>
              {isSaving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>{editItem ? 'Update' : 'Add'} Idea</>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ContentModal;
