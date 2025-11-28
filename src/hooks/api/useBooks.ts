import { useCallback } from 'react';
import { bookService } from '../../api/services/bookService';
import { useFetch } from '../useFetch';
import { SearchParams } from '../../api/types';

export const useGetBook = (id: string) => {
  const fetcher = useCallback(() => bookService.getById(id), [id]);
  return useFetch(fetcher, [id]);
};

export const useSearchBooks = (params: SearchParams) => {
  // Serialize params to ensure referential stability for the callback
  const serializedParams = JSON.stringify(params);
  
  const fetcher = useCallback(() => bookService.search(params), [serializedParams]);
  
  return useFetch(fetcher, [serializedParams]);
};

export const useHomeBooks = (params: Omit<SearchParams, 'pageNumber' | 'pageSize'>) => {
  const serializedParams = JSON.stringify(params);

  const fetcher = useCallback(async () => {
    // Fetch 5 pages in parallel
    const promises = [1, 2, 3, 4, 5].map(page => 
      bookService.search({ ...params, pageNumber: page, pageSize: 20 })
    );

    const results = await Promise.all(promises);

    // Combine items
    const allItems = results.flatMap(result => result.items || []);
    
    // Use the totalCount from the first page (or any page)
    const totalCount = results[0]?.totalCount || 0;

    return {
      items: allItems,
      totalCount: totalCount,
      pageNumber: 1,
      pageSize: 100, // We fetched 100 items
      totalPages: Math.ceil(totalCount / 100) // Adjusted total pages
    };
  }, [serializedParams]);

  return useFetch(fetcher, [serializedParams]);
};
