export interface AddFavoriteDto {
  bookId?: string | null;
}

export interface AddReviewRequestDto {
  bookId: string;
  userId?: string; // format: uuid
  rating?: number; // int32
  comment?: string | null;
}

export interface AdminUpdateUserDto {
  username?: string | null;
  fullName?: string | null;
  phoneNumber?: string | null;
  avatarUrl?: string | null;
  bio?: string | null;
  birthDate?: string | null; // date-time
  gender?: string | null;
  email?: string | null;
  role?: string | null;
}

export interface BookDto {
  id: string;
  title: string;
  authors: string;
  publisher: string;
  description: string;
  thumbnail: string;
  publishedDate: string; // date-time
  isbn: string;
  categories: string;
  price: number; // double
  url_Buy: string;
  averageRating?: number | null; // double
  ratingsCount?: number | null; // int32
  systemAverageRating?: number | null; // double
  systemRatingsCount?: number | null; // int32
}

export interface BookDtoPageResult {
  items?: BookDto[] | null;
  totalCount?: number; // int32
  pageSize?: number; // int32
  currentPage?: number; // int32
  totalPages?: number; // int32
}

export interface CreateForumCommentDto {
  content?: string | null;
}

export interface CreateForumPostDto {
  title?: string | null;
  content?: string | null;
}

export interface FavoriteBookDto {
  bookId?: string | null;
  title?: string | null;
  authors?: string | null;
  publisher?: string | null;
  description?: string | null;
  thumbnail?: string | null;
  averageRating?: number | null; // double
  ratingsCount?: number | null; // int32
  addedAt?: string; // date-time
}

export interface ForumCommentDto {
  id?: string; // uuid
  postId?: string; // uuid
  userId?: string; // uuid
  username?: string | null;
  userAvatar?: string | null;
  content?: string | null;
  createdAt?: string; // date-time
  updatedAt?: string | null; // date-time
}

export interface ForumPostDto {
  id?: string; // uuid
  title?: string | null;
  content?: string | null;
  userId?: string; // uuid
  username?: string | null;
  userAvatar?: string | null;
  createdAt?: string; // date-time
  updatedAt?: string | null; // date-time
  viewCount?: number; // int32
  commentCount?: number; // int32
  isPinned?: boolean;
  isLocked?: boolean;
}

export interface ForumPostDtoPageResult {
  items?: ForumPostDto[] | null;
  totalCount?: number; // int32
  pageSize?: number; // int32
  currentPage?: number; // int32
  totalPages?: number; // int32
}

export interface LoginRequestDto {
  email: string;
  password: string;
}

export interface UserInfoDto {
  id?: string; // uuid
  email?: string | null;
  username?: string | null;
  role?: string | null;
}

export interface LoginResponseDto {
  token?: string | null;
  expiresAt?: string; // date-time
  user?: UserInfoDto;
}

export interface RegisterRequestDto {
  email: string;
  password: string;
  username: string;
}

export interface ResendVerificationDto {
  email: string;
}

export interface ReviewDetailDto {
  id?: string; // uuid
  bookId?: string | null;
  userId?: string; // uuid
  rating?: number; // int32
  comment?: string | null;
  createdAt?: string; // date-time
  updatedAt?: string | null; // date-time
  username?: string | null;
  bookTitle?: string | null;
}

export interface ReviewDetailDtoPageResult {
  items?: ReviewDetailDto[] | null;
  totalCount?: number; // int32
  pageSize?: number; // int32
  currentPage?: number; // int32
  totalPages?: number; // int32
}

export interface ReviewListDto {
  id?: string; // uuid
  bookId?: string | null;
  userId?: string; // uuid
  rating?: number; // int32
  createdAt?: string; // date-time
  username?: string | null;
  bookTitle?: string | null;
}

export interface ReviewListDtoPageResult {
  items?: ReviewListDto[] | null;
  totalCount?: number; // int32
  pageSize?: number; // int32
  currentPage?: number; // int32
  totalPages?: number; // int32
}

export interface UpdateForumCommentDto {
  content?: string | null;
}

export interface UpdateForumPostDto {
  title?: string | null;
  content?: string | null;
}

export interface UpdateReviewRequestDto {
  rating?: number | null; // int32
  comment?: string | null;
}

export interface UpdateUserProfileDto {
  username?: string | null;
  fullName?: string | null;
  phoneNumber?: string | null;
  avatarUrl?: string | null;
  bio?: string | null;
  birthDate?: string | null; // date-time
  gender?: string | null;
}

export interface UserDto {
  id?: string; // uuid
  username?: string | null;
  email?: string | null;
  role?: string | null;
  fullName?: string | null;
  phoneNumber?: string | null;
  avatarUrl?: string | null;
  bio?: string | null;
  birthDate?: string | null; // date-time
  gender?: string | null;
  createdAt?: string; // date-time
}

export interface UserDtoPageResult {
  items?: UserDto[] | null;
  totalCount?: number; // int32
  pageSize?: number; // int32
  currentPage?: number; // int32
  totalPages?: number; // int32
}

export interface SearchParams {
  search?: string;
  sortBy?: string;
  filterBy?: string;
  isDescending?: boolean;
  pageNumber?: number;
  pageSize?: number;
  SkipCount?: number;
}
