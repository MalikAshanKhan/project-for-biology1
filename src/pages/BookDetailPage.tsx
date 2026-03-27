import { useParams } from 'react-router';
import { PlaceholderPage } from '@/components/PlaceholderPage';

export function BookDetailPage() {
  const params = useParams();
  const bookTitle = params.bookId || 'Book';
  
  return <PlaceholderPage title={bookTitle.replace(/-/g, ' ')} />;
}
