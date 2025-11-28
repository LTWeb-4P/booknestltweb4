import { axiosInstance } from '../axiosInstance';
import { BookDto, BookDtoPageResult, SearchParams } from '../types';

export const bookService = {
  getById: async (id: string): Promise<BookDto> => {
    const response = await axiosInstance.get<BookDto>(`/books/${id}`);
    return response.data;
  },

  search: async (params: SearchParams): Promise<BookDtoPageResult> => {
    // Chuẩn hóa query param
    const queryParams: any = {};

    // search term - gửi nếu có (bao gồm cả "A+B+C+D" để fetch all)
    if (params.search?.trim()) {
      queryParams.search = params.search.trim();
    }

    // filterBy
    if (params.filterBy) {
      queryParams.filterBy = params.filterBy;
    }

    // pagination
    queryParams.pageNumber = params.pageNumber || 1;
    queryParams.pageSize = params.pageSize || 12;

    // sortBy mapping chuẩn Swagger
    switch (params.sortBy) {
      case "rating":
        queryParams.sortBy = "averageRating";
        break;
      case "newest":
        queryParams.sortBy = "publishedDate";
        break;
      case "alphabet":
        queryParams.sortBy = "title";
        break;
      case "created":
      default:
        queryParams.sortBy = "publishedDate";
        break;
    }

    // isDescending
    queryParams.isDescending = params.isDescending ?? false;

    console.log("Final query params:", queryParams);

    try {
      const response = await axiosInstance.get<BookDtoPageResult>('/books/search', {
        params: queryParams,
      });

      console.log('API Response data:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('Error in bookService.search:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        url: error.config?.url,
        params: error.config?.params
      });
      throw error;
    }
  }
};
