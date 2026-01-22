import { Edit, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ContentItem } from '@/contexts/ContentContext';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface ContentTableProps {
  items: ContentItem[];
  onEdit: (item: ContentItem) => void;
  onDelete: (id: string) => void;
  statusColors?: Record<string, string>;
}

const defaultStatusColors: Record<string, string> = {
  'Not Posted': 'bg-muted text-muted-foreground',
  'Posted': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  'Not Created': 'bg-muted text-muted-foreground',
  'Created': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  'Not Published': 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
  'Published': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  'Not Designed': 'bg-muted text-muted-foreground',
  'Designed': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
};

const ContentTable = ({ items, onEdit, onDelete, statusColors = defaultStatusColors }: ContentTableProps) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-12 bg-card rounded-lg border border-border">
        <p className="text-muted-foreground">No content ideas yet. Click "Add Idea" to get started!</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-semibold">Title</TableHead>
            <TableHead className="font-semibold">Script</TableHead>
            <TableHead className="font-semibold">Created Date</TableHead>
            <TableHead className="font-semibold">Posting Date</TableHead>
            <TableHead className="font-semibold">Posting Time</TableHead>
            <TableHead className="font-semibold">Status</TableHead>
            <TableHead className="font-semibold text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id} className="hover:bg-muted/30">
              <TableCell className="font-medium max-w-[200px] truncate">{item.title}</TableCell>
              <TableCell className="max-w-[250px]">
                <p className="truncate text-muted-foreground">{item.script || '-'}</p>
              </TableCell>
              <TableCell>
                {item.createdDate ? format(new Date(item.createdDate), 'MMM d, yyyy') : '-'}
              </TableCell>
              <TableCell>
                {item.postingDate ? format(new Date(item.postingDate), 'MMM d, yyyy') : '-'}
              </TableCell>
              <TableCell>
                {item.postingTime || '-'}
              </TableCell>
              <TableCell>
                <Badge className={statusColors[item.status] || 'bg-muted text-muted-foreground'}>
                  {item.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(item)}
                    className="hover:bg-accent"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Idea</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete "{item.title}"? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => onDelete(item.id)}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ContentTable;
