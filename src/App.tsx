import { useState, useEffect } from 'react';
import { formatDateTime, formatRelativeTime, formatDateTimeShort } from './utils/dateUtils';

import { Home, Search, Heart, MessageSquare, User, Book, BookOpen, Star, ThumbsUp, Calendar, Users, Eye, EyeOff, X, Bold, Italic, AlertTriangle, Edit2, Trash2, LogOut, ArrowUpDown, Loader2, Moon, Sun, Globe, ArrowUp, ArrowDown, Reply, Pin, Lock, Unlock, Bookmark, Send } from 'lucide-react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Textarea } from './components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './components/ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from './components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Label } from './components/ui/label';
import { Separator } from './components/ui/separator';
import { toast } from 'sonner';
import { Toaster } from './components/ui/sonner';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from './components/ui/pagination';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { Switch } from './components/ui/switch';
import { translations, getTranslation, type Language } from './translations';
import { UserProfile } from './components/UserProfile';
import { UserHoverCard } from './components/UserHoverCard';
import { Logo } from './components/Logo';
import { Favicon } from './components/Favicon';
import { useSearchBooks, useGetBook, useHomeBooks } from './hooks/api/useBooks';
import { useGetReviews, useGetReviewsByBook, useCreateReview, useUpdateReview, useDeleteReview } from './hooks/api/useReviews';
import { useGetForumPosts, useGetForumPost, useCreateForumPost, useUpdateForumPost, useDeleteForumPost, useGetForumComments, useCreateForumComment, useUpdateForumComment, useDeleteForumComment } from './hooks/api/useForum';
import { bookService } from './api/services/bookService';
import { useGetUsers, useGetUser, useGetCurrentUser } from './hooks/api/useUsers';
import { useLogin, useRegister } from './hooks/api/useAuth';
import { useGetFavorites, useAddFavorite, useRemoveFavorite } from './hooks/api/useFavorites';
import { userService } from './api/services/userService';
import { BookDto, ForumPostDto, ReviewDetailDto, UserDto, SearchParams, ForumCommentDto, BookDtoPageResult } from './api/types';

type Page = 'home' | 'book-detail' | 'favorites' | 'forum' | 'forum-thread' | 'profile' | 'user-profile' | 'search';

type UserProfile = UserDto & {
  reviewCount?: number;
  contentCount?: number;
  followersCount?: number;
  followingCount?: number;
  password?: string; // Mock password for login check
};

type Book = BookDto;

type Review = ReviewDetailDto & {
  userAvatar?: string;
  title?: string;
  helpfulCount?: number;
  upvotes?: number;
  downvotes?: number;
};

type ForumThread = ForumPostDto & {
  author?: string;
  userAvatar?: string;
  tag?: 'Thảo luận' | 'Spoiler' | 'Gợi ý';
  upvotes?: number;
  downvotes?: number;
};

type ForumPost = ForumCommentDto & {
  upvotes?: number;
  downvotes?: number;
  replyTo?: string;
};

type BooksResponse = BookDtoPageResult;



function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [selectedThread, setSelectedThread] = useState<ForumThread | null>(null);
  const [viewingUser, setViewingUser] = useState<UserProfile | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [showReviewDialog, setShowReviewDialog] = useState(false);
  const [loginMode, setLoginMode] = useState<'login' | 'register'>('login');

  const [savedThreads, setSavedThreads] = useState<string[]>([]);
  const [savedComments, setSavedComments] = useState<string[]>([]);
  const [pinnedThreads, setPinnedThreads] = useState<string[]>([]);
  const [followersCount, setFollowersCount] = useState(156);
  const [followingCount, setFollowingCount] = useState(89);
  const [isFollowing, setIsFollowing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [reviewRating, setReviewRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'vi';
  });
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [showCreateThread, setShowCreateThread] = useState(false);
  const [showUnsavedChanges, setShowUnsavedChanges] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [showEditComment, setShowEditComment] = useState(false);
  const [editingComment, setEditingComment] = useState<ForumPost | null>(null);
  const [showConfirmDeleteComment, setShowConfirmDeleteComment] = useState(false);
  const [deletingCommentId, setDeletingCommentId] = useState<string | null>(null);
  const [editingPost, setEditingPost] = useState<ForumPostDto | null>(null);
  const [showEditPost, setShowEditPost] = useState(false);
  const [showDeletePost, setShowDeletePost] = useState(false);
  const [deletingPostId, setDeletingPostId] = useState<string | null>(null);
  const [newComment, setNewComment] = useState('');
  const [newThreadTitle, setNewThreadTitle] = useState('');
  const [newThreadContent, setNewThreadContent] = useState('');
  const [newThreadTag, setNewThreadTag] = useState('Thảo luận');
  const [newReviewRating, setNewReviewRating] = useState(0);
  const [newReviewContent, setNewReviewContent] = useState('');
  const [newReviewTitle, setNewReviewTitle] = useState('');
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  
  // Profile data
  const [profileData, setProfileData] = useState(() => ({
    username: '',
    fullName: '',
    email: '',
    phoneNumber: '',
    bio: '',
    birthDate: '',
    gender: 'other',
    avatarUrl: ''
  }));
  const [originalProfileData, setOriginalProfileData] = useState(profileData);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [activeProfileTab, setActiveProfileTab] = useState('info');
  
  // Pagination states
  const [homePage, setHomePage] = useState(1);
  const [searchPage, setSearchPage] = useState(1);
  const [favoritesPage, setFavoritesPage] = useState(1);
  const [forumPage, setForumPage] = useState(1);
  const itemsPerPage = 8;
  const forumItemsPerPage = 10;

  // Sort state
  const [sortBy, setSortBy] = useState<'rating' | 'newest' | 'alphabet'>('rating');
  const [forumSortBy, setForumSortBy] = useState<'newest' | 'popular' | 'alphabet'>('newest');
  
  // Filter state
  const [filterGenre, setFilterGenre] = useState<string>('all');
  const [filterAuthor, setFilterAuthor] = useState<string>('all');
  const [ratingSort, setRatingSort] = useState<'highest' | 'lowest' | 'none'>('none');

  // API Hooks
  // Determine current page number for API (only for Search)
  const apiPageNumber = currentPage === 'search' ? searchPage : 1;
  
  // Use separate hooks for Home and Search
  const { data: homeBooksData, loading: homeBooksLoading, error: homeBooksError } = useHomeBooks({
    sortBy: sortBy === 'rating' ? 'rating' : sortBy === 'newest' ? 'newest' : 'title',
    filterBy: filterGenre !== 'all' ? `categories:${filterGenre}` : undefined,
    search: "Sách việt nam", // Always fetch all for home
  });

  const { data: searchBooksData, loading: searchBooksLoading, error: searchBooksError } = useSearchBooks({
    pageNumber: apiPageNumber,
    pageSize: itemsPerPage,
    sortBy: sortBy === 'rating' ? 'rating' : sortBy === 'newest' ? 'newest' : 'title',
    filterBy: filterGenre !== 'all' ? `categories:${filterGenre}` : undefined,
    search: currentPage === 'search' ? (searchQuery || "Sách việt nam") : undefined,
  });

  // Derived state based on current page
  const booksData = currentPage === 'home' ? homeBooksData : searchBooksData;
  const booksLoading = currentPage === 'home' ? homeBooksLoading : searchBooksLoading;
  const booksError = currentPage === 'home' ? homeBooksError : searchBooksError;



  console.log('Home Page Books Debug:', {
    homeBooksData,
    homeBooksLoading,
    homeBooksError,
    items: homeBooksData?.items
  });

  // Client-side pagination for Home page
  const homeBooks = homeBooksData?.items || [];
  const paginate = (items: any[], pageNumber: number, pageSize: number = itemsPerPage) => {
    const startIndex = (pageNumber - 1) * pageSize;
    return items.slice(startIndex, startIndex + pageSize);
  };
  const paginatedHomeBooks = paginate(homeBooks, homePage);
  
  // Server-side pagination for Search page
  const paginatedSearchBooks = searchBooksData?.items || [];

  const { data: forumData, loading: forumLoading, refetch: refetchForumPosts, setData: setForumData } = useGetForumPosts({
    pageNumber: forumPage,
    pageSize: forumItemsPerPage,
    sortBy: forumSortBy === 'popular' ? 'popular' : forumSortBy === 'newest' ? 'newest' : 'title',
  });

  const { data: currentUser } = useGetCurrentUser();
  
  useEffect(() => {
    if (currentUser) {
      setIsLoggedIn(true);
      // Update profile data from API
      setProfileData({
        username: currentUser.username || '',
        fullName: currentUser.fullName || currentUser.username || '',
        email: currentUser.email || '',
        phoneNumber: currentUser.phoneNumber || '',
        bio: currentUser.bio || '',
        birthDate: currentUser.birthDate ? currentUser.birthDate.split('T')[0] : '',
        gender: currentUser.gender || 'other',
        avatarUrl: currentUser.avatarUrl || ''
      }); 
    }
  }, [currentUser]);

  const isAdmin = currentUser?.role === 'Admin';
  const { data: usersData } = useGetUsers(
    { pageNumber: 1, pageSize: 100 }, 
    { enabled: isAdmin }
  );
  
  const { data: favoritesData } = useGetFavorites();
  const { addFavorite } = useAddFavorite();
  const { removeFavorite } = useRemoveFavorite();
  
  // Extract favorite IDs
  const favorites = favoritesData?.map((book: any) => book.bookId) || [];
  const favoriteBooks: Book[] = (favoritesData || []).map((f: any) => ({
    ...f,
    id: f.bookId,
    systemAverageRating: 0,
    systemRatingsCount: 0,
    averageRating: f.averageRating || 0,
    ratingsCount: f.ratingsCount || 0,
  }));
  const { login, loading: loginLoading } = useLogin();
  const { register, loading: registerLoading } = useRegister();
  const { data: reviewsData, refetch: refetchReviews } = useGetReviews({});
  const { data: bookReviewsData, refetch: refetchBookReviews, setData: setBookReviewsData } = useGetReviewsByBook(
    selectedBook?.id || '',
    { pageNumber: 1, pageSize: 100 },
    { enabled: !!selectedBook?.id }
  );
  const { data: commentsData, refetch: refetchComments, setData: setCommentsData } = useGetForumComments(selectedThread?.id || '0', { enabled: !!selectedThread?.id && selectedThread.id !== '0' });
  const { createComment, loading: createCommentLoading } = useCreateForumComment();
  const { updateComment, loading: updateCommentLoading } = useUpdateForumComment();
  const { deleteComment, loading: deleteCommentLoading } = useDeleteForumComment();
  const { createPost, loading: createPostLoading } = useCreateForumPost();
  const { updatePost, loading: updatePostLoading } = useUpdateForumPost();
  const { deletePost, loading: deletePostLoading } = useDeleteForumPost();
  const { createReview, loading: createReviewLoading } = useCreateReview();
  const { updateReview, loading: updateReviewLoading } = useUpdateReview();
  const { deleteReview, loading: deleteReviewLoading } = useDeleteReview();
  // Derived state from API data
  const books: Book[] = booksData?.items || [];
  const totalBooks = booksData?.totalCount || 0;
  const totalBookPages = booksData?.totalPages || 1;

  const threads = (forumData?.items || []) as ForumThread[];
  const totalThreads = forumData?.totalCount || 0;
  const totalThreadPages = forumData?.totalPages || 1;

  const users = usersData || [];
  const reviews = reviewsData?.items || [];
  const comments = commentsData || [];

  // Scroll to top when changing pages
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Format price based on language
  const formatPrice = (price: number) => {
    if (language === 'vi') {
      return `${price.toLocaleString('vi-VN')} ₫`;
    } else {
      return `$${(price / 23000).toFixed(2)}`; // Convert VND to USD (approximate)
    }
  };

  const handleBookClick = async (book: Book) => {
    if (!book.id) return;
    
    try {
      // Fetch the latest book details including system reviews
      let bookDetails = await bookService.getById(book.id);
      
      // Check if critical fields are missing (common issue with getById endpoint)
      if (!bookDetails.categories || !bookDetails.publishedDate || !bookDetails.isbn) {
        // Strategy 1: Check client-side cache
        const cachedBook = homeBooksData?.items?.find((b: Book) => b.id === book.id) 
                        || searchBooksData?.items?.find((b: Book) => b.id === book.id);
        
        if (cachedBook && cachedBook.categories && cachedBook.publishedDate) {
           bookDetails = { ...bookDetails, ...cachedBook };
        } else {
           // Strategy 2: Fetch via Search API which often returns more complete data
           try {
             const searchTerm = bookDetails.title || book.title;
             
             const searchResult = await bookService.search({ 
               search: searchTerm,
               pageSize: 10 
             });
             
             const foundBook = searchResult.items?.find(b => b.id === book.id || b.title === searchTerm);
             
             if (foundBook) {
               // Merge carefully to ensure we get the rich data
               bookDetails = { 
                 ...bookDetails, 
                 ...foundBook,
                 // Explicitly ensure these are taken from foundBook if present
                 categories: foundBook.categories || bookDetails.categories,
                 publishedDate: foundBook.publishedDate || bookDetails.publishedDate,
                 isbn: foundBook.isbn || bookDetails.isbn,
                 price: foundBook.price ?? bookDetails.price
               };
             }
           } catch (searchError) {
             console.warn('Fallback search failed:', searchError);
           }
        }
      }
      
      // Merge details - prioritize API data but keep original if missing
      const updatedBook: Book = {
        ...book,
        ...bookDetails,
        // Ensure critical fields are preserved
        id: bookDetails.id || book.id,
        title: bookDetails.title || book.title,
        authors: bookDetails.authors || book.authors,
        publisher: bookDetails.publisher || book.publisher,
        description: bookDetails.description || book.description,
        thumbnail: bookDetails.thumbnail || book.thumbnail,
        publishedDate: bookDetails.publishedDate || book.publishedDate,
        isbn: bookDetails.isbn || book.isbn,
        categories: bookDetails.categories || book.categories,
        price: bookDetails.price ?? book.price,
        url_Buy: bookDetails.url_Buy || book.url_Buy,
        averageRating: bookDetails.averageRating ?? book.averageRating,
        ratingsCount: bookDetails.ratingsCount ?? book.ratingsCount,
        systemAverageRating: bookDetails.systemAverageRating ?? book.systemAverageRating,
        systemRatingsCount: bookDetails.systemRatingsCount ?? book.systemRatingsCount,
      };
      
      setSelectedBook(updatedBook);
    } catch (error) {
      console.error('Failed to fetch book details:', error);
      // Fall back to the original book data if there's an error
      // Try to find in other lists to get better data than just the favorites partial data
      const fallbackBook = homeBooksData?.items?.find((b: Book) => b.id === book.id) 
                        || searchBooksData?.items?.find((b: Book) => b.id === book.id)
                        || book;
      setSelectedBook(fallbackBook);
    }
    
    setCurrentPage('book-detail');
    scrollToTop();
  };

  const handleThreadClick = (thread: ForumThread) => {
    setSelectedThread(thread);
    setCurrentPage('forum-thread');
  };

  const toggleSaveThread = (threadId: string) => {
    if (!isLoggedIn) {
      toast.error(t('loginToSave'));
      setShowLoginDialog(true);
      return;
    }
    setSavedThreads(prev => {
      if (prev.includes(threadId)) {
        toast.success(language === 'vi' ? 'Đã bỏ lưu bài viết' : 'Thread unsaved');
        return prev.filter(id => id !== threadId);
      } else {
        toast.success(language === 'vi' ? 'Đã lưu bài viết' : 'Thread saved');
        return [...prev, threadId];
      }
    });
  };

  const togglePinThread = (threadId: string) => {
    if (!isLoggedIn) {
      toast.error(t('loginToPin'));
      setShowLoginDialog(true);
      return;
    }
    setPinnedThreads(prev => {
      if (prev.includes(threadId)) {
        toast.success(language === 'vi' ? 'Đã bỏ ghim bài viết' : 'Thread unpinned');
        return prev.filter(id => id !== threadId);
      } else {
        toast.success(language === 'vi' ? 'Đã ghim bài viết lên đầu' : 'Thread pinned to top');
        return [...prev, threadId];
      }
    });
  };

  const toggleSaveComment = (commentId: string) => {
    if (!isLoggedIn) {
      toast.error(t('loginToSave'));
      setShowLoginDialog(true);
      return;
    }
    setSavedComments(prev => {
      if (prev.includes(commentId)) {
        toast.success(language === 'vi' ? 'Đã bỏ lưu bình luận' : 'Comment unsaved');
        return prev.filter(id => id !== commentId);
      } else {
        toast.success(language === 'vi' ? 'Đã lưu bình luận' : 'Comment saved');
        return [...prev, commentId];
      }
    });
  };

  const handleSavedCommentClick = (comment: ForumPost) => {
    const thread = threads.find(t => t.id === comment.threadId);
    if (thread) {
      setSelectedThread(thread);
      setCurrentPage('forum-thread');
    }
  };

  const handleUserClick = (userId: string) => {
    const user = users.find(u => u.userId === userId);
    if (user) {
      setViewingUser(user);
      setCurrentPage('user-profile');
    }
  };

  const getUserProfile = (userId: string) => {
    return users.find(u => u.userId === userId);
  };

  const handleReviewClick = (review: Review) => {
    const book = books.find(b => b.id === review.bookId);
    if (book) {
      setSelectedBook(book);
      setCurrentPage('book-detail');
      // Scroll to reviews section after navigation
      setTimeout(() => {
        const reviewsSection = document.getElementById('reviews-section');
        if (reviewsSection) {
          reviewsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  };

  const handleWriteReview = () => {
    if (!isLoggedIn) {
      toast.error(t('loginToReview'));
      setShowLoginDialog(true);
      return;
    }
    setShowReviewDialog(true);
  };

  // Translation helper
  const t = (key: string, replacements?: Record<string, string | number>) => {
    return getTranslation(key, language, replacements);
  };

  // Save preferences to localStorage
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('language', language);
    // Update profile data when language changes
    // Update profile data when language changes - REMOVED MOCK DATA UPDATE
    // setProfileData(prev => ({
    //   ...prev,
    //   fullName: language === 'vi' ? 'Nguyễn Văn A' : 'John Doe',
    //   email: language === 'vi' ? 'nguyenvana@email.com' : 'john@email.com',
    //   bio: language === 'vi' ? 'Yêu thích đọc sách văn học Việt Nam và sách kỹ năng sống.' : 'I love reading Vietnamese literature and self-help books.'
    // }));
  }, [language]);

  const handleSubmitReview = () => {
    if (editingReview) {
      toast.success(t('reviewUpdateSuccess'));
    } else {
      toast.success(t('reviewSubmitSuccess'));
    }
    setShowReviewDialog(false);
    setReviewRating(0);
    setHasUnsavedChanges(false);
    setEditingReview(null);
  };

  const handleEditReview = (review: Review) => {
    setEditingReview(review);
    setNewReviewRating(review.rating);
    setNewReviewContent((review as any).comment || review.content || '');
    setShowReviewDialog(true);
  };

  const handleDeleteReview = async (reviewId: string) => {
    if (!confirm(t('confirmDeleteReview'))) return;
    
    try {
      // Optimistic update
      if (bookReviewsData?.items) {
        setBookReviewsData({
          ...bookReviewsData,
          items: bookReviewsData.items.filter((r: any) => r.id !== reviewId)
        });
      }

      await deleteReview(reviewId);
      toast.success(t('deleteReviewSuccess'));
      refetchReviews();
      refetchBookReviews();
      if (selectedBook?.id) {
        const updatedBookDetails = await bookService.getById(selectedBook.id);
        setSelectedBook(prev => prev ? ({ ...prev, ...updatedBookDetails }) : null);
      }
    } catch (error) {
      toast.error('Failed to delete review');
      refetchBookReviews(); // Revert on error
    }
  };

  const handleEditComment = (comment: ForumPost) => {
    setEditingComment(comment);
    setShowEditComment(true);
  };

  const handleDeleteComment = (commentId: string) => {
    setDeletingCommentId(commentId);
    setShowConfirmDeleteComment(true);
  };

  const confirmDeleteComment = async () => {
    if (!deletingCommentId) return;
    
    try {
      // Optimistic update
      if (commentsData?.items) {
        setCommentsData({
          ...commentsData,
          items: commentsData.items.filter((c: any) => c.id !== deletingCommentId)
        });
      }

      await deleteComment(deletingCommentId);
      setShowConfirmDeleteComment(false);
      setDeletingCommentId(null);
      toast.success(t('deleteSuccess'));
      refetchComments();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete comment');
      refetchComments(); // Revert on error
    }
  };

  const handleUpdateComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingComment || !editingComment.id || !editingComment.content) return;

    try {
      // Optimistic update
      if (commentsData?.items) {
        setCommentsData({
          ...commentsData,
          items: commentsData.items.map((c: any) => 
            c.id === editingComment.id 
              ? { ...c, content: editingComment.content }
              : c
          )
        });
      }

      await updateComment(editingComment.id, { content: editingComment.content });
      setShowEditComment(false);
      setEditingComment(null);
      toast.success(t('updateSuccess') || 'Comment updated successfully');
      refetchComments();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update comment');
      refetchComments(); // Revert on error
    }
  };

  const handlePostComment = async () => {
    if (!newComment.trim() || !selectedThread?.id) return;

    try {
      const newCommentData = await createComment(selectedThread.id, { content: newComment });
      
      // Optimistic update
      if (commentsData?.items) {
        setCommentsData({
          ...commentsData,
          items: [newCommentData, ...commentsData.items]
        });
      }

      setNewComment('');
      toast.success(t('submitCommentSuccess') || 'Comment posted successfully');
      refetchComments();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to post comment');
      refetchComments(); // Revert on error
    }
  };

  const handleEditThread = (thread: ForumThread) => {
    setEditingPost(thread);
    setNewThreadTitle(thread.title);
    setNewThreadContent(thread.content);
    setNewThreadTag(thread.tag || 'Thảo luận');
    setShowEditPost(true);
  };

  const handleDeleteThread = (threadId: string) => {
    setDeletingPostId(threadId);
    setShowDeletePost(true);
  };

  const confirmDeletePost = async () => {
    if (!deletingPostId) return;
    
    try {
      // Optimistic update
      if (forumData?.items) {
        setForumData({
          ...forumData,
          items: forumData.items.filter((p: any) => p.id !== deletingPostId)
        });
      }

      await deletePost(deletingPostId);
      setShowDeletePost(false);
      setDeletingPostId(null);
      toast.success(t('deleteSuccess'));
      refetchForumPosts();
      setCurrentPage('forum');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete post');
      refetchForumPosts(); // Revert on error
    }
  };

  const handleReviewCardClick = async (review: Review) => {
    if (!review.bookId) return;
    try {
      // Show loading state if needed, or just navigate
      // We need to fetch the book details to set selectedBook
      // Assuming bookService is available in scope or imported
      const book = await bookService.getById(review.bookId);
      setSelectedBook(book);
      setCurrentPage('book-detail');
      window.scrollTo(0, 0);
    } catch (error) {
      console.error('Failed to load book details', error);
      toast.error('Failed to load book details');
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Gọi API để lưu profile
      if (currentUser?.id) {
        // Chỉ gửi những trường có trong UpdateUserProfileDto
        const updateData: any = {
          username: profileData.username || undefined,
          fullName: profileData.fullName || undefined,
          phoneNumber: profileData.phoneNumber || undefined,
          bio: profileData.bio || undefined,
          gender: profileData.gender || undefined,
        };

        // Chỉ gửi birthDate nếu có và valid
        if (profileData.birthDate) {
          try {
            updateData.birthDate = new Date(profileData.birthDate).toISOString();
          } catch {
            delete updateData.birthDate;
          }
        }

        // Chỉ gửi avatarUrl nếu có và là URL thực (không phải data URL)
        if (profileData.avatarUrl && !profileData.avatarUrl.startsWith('data:')) {
          updateData.avatarUrl = profileData.avatarUrl;
        }

        console.log('Sending profile update:', updateData);

        await userService.updateProfile(currentUser.id, updateData);
        
        setOriginalProfileData(profileData);
        setIsEditingProfile(false);
        setAvatarFile(null);
        setAvatarPreview(null);
        toast.success(t('profileUpdateSuccess'));
        
        // Reload user data từ server
        setTimeout(() => window.location.reload(), 1000);
      }
    } catch (error: any) {
      console.error('Profile update error:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });
      toast.error(error.response?.data?.message || error.message || t('updateFailed'));
    }
  };

  const handleCancelEditProfile = () => {
    setProfileData(originalProfileData); // Khôi phục dữ liệu cũ
    setIsEditingProfile(false);
    setAvatarFile(null);
    setAvatarPreview(null);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error(language === 'vi' ? 'Vui lòng chọn file ảnh' : 'Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error(language === 'vi' ? 'Ảnh không được vượt quá 5MB' : 'Image size must not exceed 5MB');
      return;
    }

    setAvatarFile(file);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setAvatarPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const uploadAvatarToServer = async () => {
    if (!avatarFile) return;

    setUploadingAvatar(true);
    try {
      const avatarUrl = await userService.uploadAvatar(avatarFile);
      
      // Chỉ update nếu là URL thực (không phải data URL)
      if (avatarUrl && !avatarUrl.startsWith('data:')) {
        setProfileData(prev => ({ ...prev, avatarUrl }));
        setAvatarFile(null);
        setAvatarPreview(null);
        toast.success(language === 'vi' ? 'Tải ảnh lên thành công' : 'Avatar uploaded successfully');
      } else {
        // Nếu là data URL (fallback), chỉ show preview, không save
        toast.info(language === 'vi' ? 'Ảnh được lưu cục bộ. Vui lòng bấm Save Profile để lưu.' : 'Image saved locally. Click Save Profile to finalize.');
        setAvatarFile(null);
      }
    } catch (error) {
      console.error('Avatar upload error:', error);
      toast.error(language === 'vi' ? 'Lỗi tải ảnh lên' : 'Failed to upload avatar');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleToggleFavorite = async (bookId: string) => {
    if (!isLoggedIn) {
      toast.error(t('loginToAddFavorites'));
      setShowLoginDialog(true);
      return;
    }
    
    if (favorites.includes(bookId)) {
      await removeFavorite(bookId);
      toast.success(t('removedFromFavorites'));
    } else {
      await addFavorite({ bookId });
      toast.success(t('addedToFavorites'));
    }
    // Refresh favorites list (handled by hook re-fetch or optimistic update if implemented)
    // For now, we rely on the hook's data update or manual refresh if needed.
    // Ideally, invalidate query or refetch. Since we use simple hooks, we might need to trigger a reload or use a context.
    // Given the current setup, a page reload might be needed to see changes immediately if not using a query client.
    // However, let's assume the hook updates or we can force it.
    window.location.reload(); // Temporary fix to refresh state
  };

  const calculatePasswordStrength = (pass: string) => {
    let strength = 0;
    if (pass.length >= 8) strength++;
    if (pass.length >= 12) strength++;
    if (/[a-z]/.test(pass) && /[A-Z]/.test(pass)) strength++;
    if (/\d/.test(pass)) strength++;
    if (/[^a-zA-Z\d]/.test(pass)) strength++;
    return Math.min(strength, 3); // 0-3: weak, medium, strong
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    setPasswordStrength(calculatePasswordStrength(value));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await login({ email, password });
      if (response && response.token) {
        localStorage.setItem('token', response.token);
        setIsLoggedIn(true);
        setShowLoginDialog(false);
        setEmail('');
        setPassword('');
        toast.success(t('loginSuccess'));
        window.location.reload();
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || (language === 'vi' ? 'Đăng nhập thất bại' : 'Login failed'));
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error(language === 'vi' ? 'Mật khẩu không khớp' : 'Passwords do not match');
      return;
    }
    if (passwordStrength < 2) {
      toast.error(language === 'vi' ? 'Mật khẩu quá yếu' : 'Password is too weak');
      return;
    }

    try {
      await register({ email, password, username: email.split('@')[0] });
      toast.success(language === 'vi' ? 'Đăng ký thành công! Vui lòng kiểm tra email.' : 'Registration successful! Please check your email.');
      setLoginMode('login');
      setPassword('');
      setConfirmPassword('');
    } catch (error: any) {
      toast.error(error.response?.data?.message || (language === 'vi' ? 'Đăng ký thất bại' : 'Registration failed'));
    }
  };


  // Pagination helpers


  const getTotalPages = (totalItems: number, perPage: number = itemsPerPage) => {
    return Math.ceil(totalItems / perPage);
  };

  // Filter and sort books
  const filterAndSortBooks = (books: Book[]) => {
    let filtered = [...books];
    
    // Apply genre filter
    if (filterGenre !== 'all') {
      filtered = filtered.filter(book => book.categories === filterGenre);
    }
    
    // Apply author filter
    if (filterAuthor !== 'all') {
      filtered = filtered.filter(book => book.authors === filterAuthor);
    }
    
    // Apply rating sort
    if (ratingSort === 'highest') {
      return filtered.sort((a, b) => (b.systemAverageRating || 0) - (a.systemAverageRating || 0));
    } else if (ratingSort === 'lowest') {
      return filtered.sort((a, b) => (a.systemAverageRating || 0) - (b.systemAverageRating || 0));
    }
    
    // Apply default sort
    if (sortBy === 'rating') {
      return filtered.sort((a, b) => (b.systemAverageRating || 0) - (a.systemAverageRating || 0));
    } else if (sortBy === 'newest') {
      return filtered.sort((a, b) => new Date(b.publishedDate || 0).getTime() - new Date(a.publishedDate || 0).getTime());
    } else {
      return filtered.sort((a, b) => (a.title || '').localeCompare(b.title || '', 'vi'));
    }
  };
  
  // Sort books (backward compatibility)
  const sortBooks = (books: Book[]) => {
    const sorted = [...books];
    if (sortBy === 'rating') {
      return sorted.sort((a, b) => (b.systemAverageRating || 0) - (a.systemAverageRating || 0));
    } else if (sortBy === 'newest') {
      return sorted.sort((a, b) => new Date(b.publishedDate || 0).getTime() - new Date(a.publishedDate || 0).getTime());
    } else {
      return sorted.sort((a, b) => (a.title || '').localeCompare(b.title || '', 'vi'));
    }
  };

  // Sort forum threads
  const sortForumThreads = (threads: ForumThread[]) => {
    const sorted = [...threads];
    // Sort by the selected criteria
    let sortedByPreference;
    if (forumSortBy === 'newest') {
      sortedByPreference = sorted.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
    } else if (forumSortBy === 'popular') {
      sortedByPreference = sorted.sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0));
    } else {
      sortedByPreference = sorted.sort((a, b) => (a.title || '').localeCompare(b.title || '', 'vi'));
    }
    // Always put pinned threads at the top
    return sortedByPreference.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return 0;
    });
  };

  // Get unique genres and authors
  const uniqueGenres = Array.from(new Set(books.map(book => book.categories)));
  const uniqueAuthors = Array.from(new Set(books.map(book => book.authors)));

  // Filter books based on search
  // Filter books based on search
  const filteredBooks = searchQuery
    ? books.filter(book => 
        (book.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (book.authors || '').toLowerCase().includes(searchQuery.toLowerCase())
      )
    : books;

  // Sorted and paginated data
  const sortedHomeBooks = sortBooks(books);
  const sortedSearchBooks = filterAndSortBooks(filteredBooks);
  const sortedFavoriteBooks = sortBooks(favoriteBooks);
  const sortedForumThreads = sortForumThreads(threads);
  
  // Sort forum threads to show pinned threads first
  const sortedForumThreadsWithPins = [...sortedForumThreads].sort((a, b) => {
    const aIsPinned = pinnedThreads.includes(a.id);
    const bIsPinned = pinnedThreads.includes(b.id);
    if (aIsPinned && !bIsPinned) return -1;
    if (!aIsPinned && bIsPinned) return 1;
    return 0;
  });

  const paginatedFavoriteBooks = paginate(sortedFavoriteBooks, favoritesPage);
  const paginatedForumThreads = paginate(sortedForumThreadsWithPins, forumPage, forumItemsPerPage);

  const Navigation = () => (
    <nav className="fixed left-0 top-0 h-full w-64 bg-background dark:bg-card border-r border-border p-6 hidden lg:block overflow-y-auto">
      <div className="mb-8">
        <Logo size="medium" appName={t('appName')} />
      </div>

      {/* Settings Section */}
      <div className="mb-6 p-4 bg-muted/50 dark:bg-muted/20 rounded-lg space-y-3">
        {/* Language Selector */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm">{t('language')}</span>
          <Select value={language} onValueChange={(value: Language) => setLanguage(value)}>
            <SelectTrigger className="w-[100px] h-8 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="vi">Tiếng Việt</SelectItem>
              <SelectItem value="en">English</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Dark Mode Toggle */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {isDarkMode ? <Moon className="w-4 h-4 text-muted-foreground" /> : <Sun className="w-4 h-4 text-muted-foreground" />}
            <span className="text-sm">{t('darkMode')}</span>
          </div>
          <Switch checked={isDarkMode} onCheckedChange={setIsDarkMode} />
        </div>
      </div>
      
      <div className="space-y-2">
        <button
          onClick={() => setCurrentPage('home')}
          className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-colors ${
            currentPage === 'home' ? 'bg-[#512BD4] text-white' : 'text-foreground hover:bg-muted'
          }`}
        >
          <Home className="w-5 h-5" />
          {t('home')}
        </button>
        
        <button
          onClick={() => setCurrentPage('search')}
          className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-colors ${
            currentPage === 'search' ? 'bg-[#512BD4] text-white' : 'text-foreground hover:bg-muted'
          }`}
        >
          <Search className="w-5 h-5" />
          {t('search')}
        </button>
        
        <button
          onClick={() => setCurrentPage('favorites')}
          className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-colors ${
            currentPage === 'favorites' ? 'bg-[#512BD4] text-white' : 'text-foreground hover:bg-muted'
          }`}
        >
          <Heart className="w-5 h-5" />
          {t('favorites')}
        </button>
        
        <button
          onClick={() => setCurrentPage('forum')}
          className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-colors ${
            currentPage === 'forum' ? 'bg-[#512BD4] text-white' : 'text-foreground hover:bg-muted'
          }`}
        >
          <MessageSquare className="w-5 h-5" />
          {t('forum')}
        </button>
        
        <button
          onClick={() => setCurrentPage('profile')}
          className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-colors ${
            currentPage === 'profile' ? 'bg-[#512BD4] text-white' : 'text-foreground hover:bg-muted'
          }`}
        >
          <User className="w-5 h-5" />
          {t('profile')}
        </button>
      </div>

      <Separator className="my-6" />

      {isLoggedIn ? (
        <div className="space-y-2">
          <div className="flex items-center gap-3 px-4 py-3">
            <Avatar>
              <AvatarFallback>{(profileData.fullName || profileData.username || 'U').charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm">{profileData.fullName || profileData.username}</p>
              <p className="text-xs text-muted-foreground">{profileData.email}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            onClick={() => {
              setIsLoggedIn(false);
              setCurrentPage('home');
              setIsEditingProfile(false);
              toast.success(t('logoutSuccess'));
            }}
            className="w-full justify-start gap-3 px-4 py-3 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
          >
            <LogOut className="w-5 h-5" />
            {t('logout')}
          </Button>
        </div>
      ) : (
        <Button 
          onClick={() => setShowLoginDialog(true)}
          className="w-full bg-[#512BD4] hover:bg-[#4024a8]"
        >
          {t('login')}
        </Button>
      )}
    </nav>
  );

  const MobileHeader = () => (
    <div className="fixed top-0 left-0 right-0 bg-background dark:bg-card border-b border-border px-4 py-3 flex items-center justify-between lg:hidden z-50">
      <Logo size="small" appName={t('appName')} />
      
      <div className="flex items-center gap-3">
        {/* Language Selector */}
        <Select value={language} onValueChange={(value: Language) => setLanguage(value)}>
          <SelectTrigger className="w-[85px] h-8 text-xs border-0 bg-transparent shadow-none px-1">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="vi">Tiếng Việt</SelectItem>
            <SelectItem value="en">English</SelectItem>
          </SelectContent>
        </Select>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-1.5 rounded-md hover:bg-muted transition-colors"
          aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDarkMode ? (
            <Moon className="w-4 h-4 text-muted-foreground" />
          ) : (
            <Sun className="w-4 h-4 text-muted-foreground" />
          )}
        </button>

        {isLoggedIn ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setIsLoggedIn(false);
              setCurrentPage('home');
              setIsEditingProfile(false);
              toast.success(t('logoutSuccess'));
            }}
            className="text-sm text-red-600 hover:text-red-700 hover:bg-red-50 gap-1"
          >
            <LogOut className="w-4 h-4" />
            {t('logout')}
          </Button>
        ) : (
          <Button
            size="sm"
            onClick={() => setShowLoginDialog(true)}
            className="bg-[#512BD4] hover:bg-[#4024a8]"
          >
            {t('login')}
          </Button>
        )}
      </div>
    </div>
  );

  const MobileNav = () => (
    <nav className="fixed bottom-0 left-0 right-0 bg-background dark:bg-card border-t border-border px-4 py-3 flex justify-around lg:hidden z-50">
      <button
        onClick={() => setCurrentPage('home')}
        className={`flex flex-col items-center gap-1 ${
          currentPage === 'home' ? 'text-[#512BD4]' : 'text-muted-foreground'
        }`}
      >
        <Home className="w-6 h-6" />
        <span className="text-xs">{t('home')}</span>
      </button>
      
      <button
        onClick={() => setCurrentPage('search')}
        className={`flex flex-col items-center gap-1 ${
          currentPage === 'search' ? 'text-[#512BD4]' : 'text-muted-foreground'
        }`}
      >
        <Search className="w-6 h-6" />
        <span className="text-xs">{t('search')}</span>
      </button>
      
      <button
        onClick={() => setCurrentPage('forum')}
        className={`flex flex-col items-center gap-1 ${
          currentPage === 'forum' ? 'text-[#512BD4]' : 'text-muted-foreground'
        }`}
      >
        <MessageSquare className="w-6 h-6" />
        <span className="text-xs">{t('forum')}</span>
      </button>
      
      <button
        onClick={() => setCurrentPage('favorites')}
        className={`flex flex-col items-center gap-1 ${
          currentPage === 'favorites' ? 'text-[#512BD4]' : 'text-muted-foreground'
        }`}
      >
        <Heart className="w-6 h-6" />
        <span className="text-xs">{t('favorites')}</span>
      </button>
      
      <button
        onClick={() => setCurrentPage('profile')}
        className={`flex flex-col items-center gap-1 ${
          currentPage === 'profile' ? 'text-[#512BD4]' : 'text-muted-foreground'
        }`}
      >
        <User className="w-6 h-6" />
        <span className="text-xs">{t('profile')}</span>
      </button>
    </nav>
  );

  const BookCard = ({ book }: { book: Book }) => {
    const [isHovered, setIsHovered] = useState(false);
    
    const handleReadBook = (e: React.MouseEvent) => {
      e.stopPropagation();
      let url = book.url_Buy;
      if (!url) {
        if (book.isbn) {
          url = `https://www.google.com/search?tbm=bks&q=isbn:${book.isbn}`;
        } else {
          const query = encodeURIComponent(`${book.title} ${book.authors}`);
          url = `https://www.google.com/search?tbm=bks&q=${query}`;
        }
      }
      window.open(url, '_blank');
    };

    return (
      <Card 
        className="overflow-hidden hover:shadow-lg dark:hover:shadow-xl transition-shadow cursor-pointer relative group" 
        onClick={() => handleBookClick(book)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="aspect-[2/3] overflow-hidden relative">
          <img src={book.thumbnail} alt={book.title} className="w-full h-full object-cover" />
          
          {isHovered && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center transition-all duration-300">
              <Button 
                className="bg-orange-600 hover:bg-orange-700 gap-2 shadow-lg"
                onClick={handleReadBook}
              >
                <BookOpen className="w-4 h-4" />
                {t('readBook')}
              </Button>
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <h3 className="line-clamp-2 mb-1">{book.title}</h3>
          <p className="text-sm text-muted-foreground mb-3">{book.authors}</p>
          
          <div className="space-y-1 text-sm">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>{book.averageRating || 0}</span>
              <span className="text-muted-foreground">({(book.ratingsCount || 0).toLocaleString()} Google)</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 fill-[#10B981] text-[#10B981]" />
              <span>{book.systemAverageRating || 0}</span>
              <span className="text-muted-foreground">({(book.systemRatingsCount || 0).toLocaleString()} {t('users')})</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Button className="w-full bg-[#512BD4] hover:bg-[#4024a8]" size="sm">
            {t('viewDetail')}
          </Button>
        </CardFooter>
      </Card>
    );
  };

  const ReviewCard = ({ review, clickable = false }: { review: Review, clickable?: boolean }) => (
    <Card 
      className={clickable ? "cursor-pointer hover:shadow-lg transition-shadow" : ""}
      onClick={clickable ? () => handleReviewCardClick(review) : undefined}
    >
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar>
            <AvatarFallback>{(review.username || '?')[0]}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              {getUserProfile(review.userId || '') ? (
                <UserHoverCard
                  userId={review.userId || ''}
                  username={getUserProfile(review.userId || '')?.username || ''}
                  fullName={getUserProfile(review.userId || '')?.fullName || ''}
                  bio={getUserProfile(review.userId || '')?.bio}
                  reviewCount={getUserProfile(review.userId || '')?.reviewCount}
                  commentCount={getUserProfile(review.userId || '')?.commentCount}
                  followersCount={getUserProfile(review.userId || '')?.followersCount}
                  isLoggedIn={isLoggedIn}
                  isCurrentUser={isLoggedIn && review.userId === '1'}
                  language={language}
                  onViewProfile={() => review.userId && handleUserClick(review.userId)}
                >
                  <span 
                    className="font-medium cursor-pointer hover:text-[#512BD4] hover:underline"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (review.userId) handleUserClick(review.userId);
                    }}
                  >

                  {review.username || (review.userId === currentUser?.id ? currentUser?.username : null) || t('anonymous', { defaultValue: 'Anonymous' })}
                </span>
              </UserHoverCard>
            ) : (
              <span className="font-medium">{review.username || (review.userId === currentUser?.id ? currentUser?.username : null) || t('anonymous', { defaultValue: 'Anonymous' })}</span>
            )}
            <span className="text-sm text-muted-foreground">•</span>
            <span className="text-sm text-muted-foreground">
              {review.date || ((review as any).createdAt ? new Date((review as any).createdAt).toLocaleDateString('vi-VN') : '')}
            </span>
            
            {isLoggedIn && currentUser?.id === review.userId && (
              <div className="flex gap-1 ml-auto">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEditReview(review);
                  }}
                >
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteReview(review.id);
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
          
          <div className="flex gap-1 mb-3">
            {[1, 2, 3, 4, 5].map(star => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= review.rating
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          
          {(review.title || review.bookTitle) && (
            <h3 className="text-lg font-semibold mb-2">{review.title || review.bookTitle}</h3>
          )}
          
          {((review as any).comment || review.content) && (
            <p className="text-foreground font-medium leading-relaxed mb-4">
              {(review as any).comment || review.content}
            </p>
          )}
            
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 border rounded-md">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="gap-1 h-8 px-2"
                  onClick={(e) => {
                    if (clickable) e.stopPropagation();
                    toast.success('Upvoted!');
                  }}
                >
                  <ArrowUp className="w-4 h-4" />
                  <span className="text-sm">{review.upvotes}</span>
                </Button>
                <Separator orientation="vertical" className="h-4" />
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="gap-1 h-8 px-2"
                  onClick={(e) => {
                    if (clickable) e.stopPropagation();
                    toast.success('Downvoted!');
                  }}
                >
                  <ArrowDown className="w-4 h-4" />
                  <span className="text-sm">{review.downvotes}</span>
                </Button>
              </div>
              {isLoggedIn && review.userId === '1' && (
                <>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEditReview(review);
                    }}
                    className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-950 gap-1"
                  >
                    <Edit2 className="w-4 h-4" />
                    {t('edit')}
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowConfirmDelete(true);
                    }}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950 gap-1"
                  >
                    <Trash2 className="w-4 h-4" />
                    {t('delete')}
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="space-y-12">
            {/* Hero Section */}
            <div className="text-center py-12 bg-gradient-to-br from-[#512BD4]/10 to-[#10B981]/10 dark:from-[#512BD4]/20 dark:to-[#10B981]/20 rounded-2xl">
              <h1 className="mb-4">{t('heroTitle')}</h1>
              <p className="text-muted-foreground mb-8">{t('heroSubtitle')}</p>
              <Button 
                size="lg"
                onClick={() => setCurrentPage('search')}
                className="bg-[#512BD4] hover:bg-[#4024a8]"
              >
                {t('exploreBooks')}
              </Button>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder={t('searchPlaceholder')}
                  className="pl-12 py-6"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setCurrentPage('search')}
                />
              </div>
            </div>

            {/* Featured Books */}
            <div>
              {false && booksError && (
                <Alert variant="destructive" className="mb-6">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>{t('error')}</AlertTitle>
                  <AlertDescription>
                    {booksError}. {language === 'vi' ? 'Vui lòng kiểm tra kết nối server.' : 'Please check server connection.'}
                  </AlertDescription>
                </Alert>
              )}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h2>{t('featuredBooks')}</h2>
                <div className="flex items-center gap-2">
                  <ArrowUpDown className="w-4 h-4 text-muted-foreground" />
                  <Select value={sortBy} onValueChange={(value: 'rating' | 'newest' | 'alphabet') => {
                    setSortBy(value);
                    setHomePage(1);
                  }}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rating">{t('sortPopular')}</SelectItem>
                      <SelectItem value="newest">{t('sortNewest')}</SelectItem>
                      <SelectItem value="alphabet">{t('sortAlphabet')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                {booksLoading ? (
                  <div className="col-span-full flex flex-col items-center justify-center py-12 text-muted-foreground">
                    <Loader2 className="w-8 h-8 animate-spin mb-2" />
                    <p>{language === 'vi' ? 'Đang tải sách...' : 'Fetching books...'}</p>
                  </div>
                ) : (
                  paginatedHomeBooks.map(book => (
                    <BookCard key={book.id} book={book} />
                  ))
                )}
              </div>
              
              {/* Pagination */}
              {/* Pagination */}
              {(booksData?.totalPages || 0) > 1 && (
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious 
                        onClick={() => {
                          setHomePage(Math.max(1, homePage - 1));
                          scrollToTop();
                        }}
                        className={homePage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                      />
                    </PaginationItem>
                    
                    {Array.from({ length: Math.min(5, booksData?.totalPages || 0) }, (_, i) => {
                        let pageNumber;
                        const totalPages = booksData?.totalPages || 0;
                        if (totalPages <= 5) {
                            pageNumber = i + 1;
                        } else if (homePage <= 3) {
                            pageNumber = i + 1;
                        } else if (homePage >= totalPages - 2) {
                            pageNumber = totalPages - 4 + i;
                        } else {
                            pageNumber = homePage - 2 + i;
                        }

                        return (
                          <PaginationItem key={pageNumber}>
                            <PaginationLink
                              onClick={() => {
                                setHomePage(pageNumber);
                                scrollToTop();
                              }}
                              isActive={homePage === pageNumber}
                              className="cursor-pointer"
                            >
                              {pageNumber}
                            </PaginationLink>
                          </PaginationItem>
                        );
                    })}
                    
                    <PaginationItem>
                      <PaginationNext 
                        onClick={() => {
                          setHomePage(Math.min(booksData?.totalPages || 1, homePage + 1));
                          scrollToTop();
                        }}
                        className={homePage === (booksData?.totalPages || 1) ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              )}
            </div>
          </div>
        );

      case 'search':
        return (
          <div className="space-y-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder={t('searchPlaceholder')}
                className="pl-12 py-6"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchPage(1); // Reset to first page on search
                }}
                autoFocus
              />
            </div>

            {/* Filter Box */}
            <Card className="bg-gradient-to-br from-[#512BD4]/5 to-[#10B981]/5 dark:from-[#512BD4]/10 dark:to-[#10B981]/10">
              <CardContent className="p-6">
                <h3 className="mb-4 flex items-center gap-2">
                  <ArrowUpDown className="w-5 h-5 text-[#512BD4]" />
                  {t('filterBy')}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Genre Filter */}
                  <div>
                    <Label className="mb-2 block text-sm">{t('filterByGenre')}</Label>
                    <Select value={filterGenre} onValueChange={(value) => {
                      setFilterGenre(value);
                      setSearchPage(1);
                    }}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">{t('allGenres')}</SelectItem>
                        {uniqueGenres.map(genre => (
                          <SelectItem key={genre} value={genre}>{genre}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  {/* Author Filter */}
                  <div>
                    <Label className="mb-2 block text-sm">{t('filterByAuthor')}</Label>
                    <Select value={filterAuthor} onValueChange={(value) => {
                      setFilterAuthor(value);
                      setSearchPage(1);
                    }}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">{t('allAuthors')}</SelectItem>
                        {uniqueAuthors.map(author => (
                          <SelectItem key={author} value={author}>{author}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  {/* Rating Sort */}
                  <div>
                    <Label className="mb-2 block text-sm">{t('sortByRating')}</Label>
                    <Select value={ratingSort} onValueChange={(value: 'highest' | 'lowest' | 'none') => {
                      setRatingSort(value);
                      setSearchPage(1);
                    }}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">{t('sortBy')}</SelectItem>
                        <SelectItem value="highest">{t('highestRating')}</SelectItem>
                        <SelectItem value="lowest">{t('lowestRating')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div>
              {false && booksError && (
                <Alert variant="destructive" className="mb-6">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>{t('error')}</AlertTitle>
                  <AlertDescription>
                    {booksError}. {language === 'vi' ? 'Vui lòng kiểm tra kết nối server.' : 'Please check server connection.'}
                  </AlertDescription>
                </Alert>
              )}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <p className="text-muted-foreground">
                  {searchQuery ? t('foundResults', { count: filterAndSortBooks(filteredBooks).length, query: searchQuery }) : t('allBooks', { count: filterAndSortBooks(books).length })}
                </p>
                <div className="flex items-center gap-2">
                  <ArrowUpDown className="w-4 h-4 text-muted-foreground" />
                  <Select value={sortBy} onValueChange={(value: 'rating' | 'newest' | 'alphabet') => {
                    setSortBy(value);
                    setSearchPage(1);
                  }}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rating">{t('sortPopular')}</SelectItem>
                      <SelectItem value="newest">{t('sortNewest')}</SelectItem>
                      <SelectItem value="alphabet">{t('sortAlphabet')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                {booksLoading ? (
                  <div className="col-span-full flex flex-col items-center justify-center py-12 text-muted-foreground">
                    <Loader2 className="w-8 h-8 animate-spin mb-2" />
                    <p>{language === 'vi' ? 'Đang tìm kiếm...' : 'Searching...'}</p>
                  </div>
                ) : (
                  paginatedSearchBooks.map(book => (
                    <BookCard key={book.id} book={book} />
                  ))
                )}
              </div>

              {/* Pagination */}
              {(booksData?.totalPages || 0) > 1 && (
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious 
                        onClick={() => {
                          setSearchPage(Math.max(1, searchPage - 1));
                          scrollToTop();
                        }}
                        className={searchPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                      />
                    </PaginationItem>
                    
                    {Array.from({ length: Math.min(5, booksData?.totalPages || 0) }, (_, i) => {
                        let pageNumber;
                        const totalPages = booksData?.totalPages || 0;
                        if (totalPages <= 5) {
                            pageNumber = i + 1;
                        } else if (searchPage <= 3) {
                            pageNumber = i + 1;
                        } else if (searchPage >= totalPages - 2) {
                            pageNumber = totalPages - 4 + i;
                        } else {
                            pageNumber = searchPage - 2 + i;
                        }
                        
                        return (
                          <PaginationItem key={pageNumber}>
                            <PaginationLink
                              onClick={() => {
                                setSearchPage(pageNumber);
                                scrollToTop();
                              }}
                              isActive={searchPage === pageNumber}
                              className="cursor-pointer"
                            >
                              {pageNumber}
                            </PaginationLink>
                          </PaginationItem>
                        );
                    })}
                    
                    <PaginationItem>
                      <PaginationNext 
                        onClick={() => {
                          setSearchPage(Math.min(booksData?.totalPages || 1, searchPage + 1));
                          scrollToTop();
                        }}
                        className={searchPage === (booksData?.totalPages || 1) ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              )}
            </div>
          </div>
        );

      case 'book-detail':
        if (!selectedBook) return null;
        
        return (
          <div className="space-y-8">
            <Button variant="ghost" onClick={() => setCurrentPage('home')} className="gap-2">
              ← {t('back')}
            </Button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column */}
              <div className="space-y-4">
                <div className="aspect-[2/3] overflow-hidden rounded-lg">
                  <img src={selectedBook.thumbnail} alt={selectedBook.title} className="w-full h-full object-cover" />
                </div>
                
                <Button
                  variant="outline"
                  className="w-full gap-2"
                  onClick={() => handleToggleFavorite(selectedBook.id)}
                >
                  <Heart className={`w-4 h-4 ${favorites.includes(selectedBook.id) ? 'fill-red-500 text-red-500' : ''}`} />
                  {favorites.includes(selectedBook.id) ? t('removeFromFavorites') : t('addToFavorites')}
                </Button>

                {/* Dual Rating */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">{t('ratings')}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        <span className="text-2xl">{selectedBook.averageRating || 0}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {(selectedBook.ratingsCount || 0).toLocaleString()} {t('googleRatings')}
                      </p>
                    </div>

                    <Separator />

                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Star className="w-5 h-5 fill-[#10B981] text-[#10B981]" />
                        <span className="text-2xl">
                          {(() => {
                            const reviews = bookReviewsData?.items || [];
                            if (reviews.length === 0) return 0;
                            const total = reviews.reduce((sum: number, r: any) => sum + r.rating, 0);
                            return (total / reviews.length).toFixed(1);
                          })()}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {(bookReviewsData?.items?.length || 0).toLocaleString()} {t('communityRatings')}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              {/* Debug Info
              <div className="col-span-1 lg:col-span-3 bg-gray-100 p-4 rounded text-xs font-mono overflow-auto max-h-60">
                <p><strong>Debug Data:</strong></p>
                <p>Book ID: {selectedBook.id}</p>
                <p>url_Buy: {selectedBook.url_Buy || 'MISSING'}</p>
                <p>Reviews Count: {bookReviewsData?.items?.length || 0}</p>
                <p>First Review: {JSON.stringify(bookReviewsData?.items?.[0] || {}, null, 2)}</p>
              </div> */}

              {/* Right Column */}
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h1 className="mb-2">{selectedBook.title}</h1>
                  <p className="text-muted-foreground mb-4">{t('author')}: {selectedBook.authors}</p>
                  
                  <Button
                    onClick={handleWriteReview}
                    className="bg-[#512BD4] hover:bg-[#4024a8] gap-2"
                  >
                    <Star className="w-4 h-4" />
                    {t('writeReview')}
                  </Button>
                </div>

                <div className="space-y-4 mt-6">
                  <div>
                    <h3 className="font-semibold mb-2">{t('description')}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {selectedBook.description || t('noDescription')}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-semibold block">{t('publisher')}:</span>
                      <span className="text-muted-foreground">{selectedBook.publisher || t('unknown')}</span>
                    </div>
                    <div>
                      <span className="font-semibold block">{t('publishedDate')}:</span>
                      <span className="text-muted-foreground">{selectedBook.publishedDate ? formatDateTime(selectedBook.publishedDate) : t('unknown')}</span>
                    </div>
                    <div>
                      <span className="font-semibold block">ISBN:</span>
                      <span className="text-muted-foreground">{selectedBook.isbn || t('unknown')}</span>
                    </div>
                    <div>
                      <span className="font-semibold block">{t('categories')}:</span>
                      <span className="text-muted-foreground">{selectedBook.categories || t('unknown')}</span>
                    </div>
                    <div>
                      <span className="font-semibold block">{t('price')}:</span>
                      <span className="text-muted-foreground">
                        {selectedBook.price ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'USD' }).format(selectedBook.price) : t('free')}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button 
                      className="flex-1 bg-[#512BD4] hover:bg-[#4024a8] gap-2"
                      onClick={() => {
                        let url = selectedBook.url_Buy;
                        if (!url) {
                          if (selectedBook.isbn) {
                            url = `https://www.google.com/search?tbm=bks&q=isbn:${selectedBook.isbn}`;
                          } else {
                            const query = encodeURIComponent(`${selectedBook.title} ${selectedBook.authors}`);
                            url = `https://www.google.com/search?tbm=bks&q=${query}`;
                          }
                        }
                        window.open(url, '_blank');
                      }}
                    >
                      <Book className="w-4 h-4" />
                      {t('buyNow')}
                    </Button>

                    <Button 
                      className="flex-1 bg-orange-600 hover:bg-orange-700 gap-2"
                      onClick={() => {
                        // Reading button - same logic as Buy Now
                        let url = selectedBook.url_Buy;
                        if (!url) {
                          if (selectedBook.isbn) {
                            url = `https://www.google.com/search?tbm=bks&q=isbn:${selectedBook.isbn}`;
                          } else {
                            const query = encodeURIComponent(`${selectedBook.title} ${selectedBook.authors}`);
                            url = `https://www.google.com/search?tbm=bks&q=${query}`;
                          }
                        }
                        window.open(url, '_blank');
                      }}
                    >
                      <Book className="w-4 h-4" />
                      {t('readBook')}
                    </Button>
                  </div>
                </div>

                <Separator />

                {/* Reviews */}
                <div id="reviews-section">
                  <h2 className="mb-6">{t('reviews')}</h2>
                  <div className="space-y-4">
                    {Array.isArray(bookReviewsData?.items) && bookReviewsData?.items.map((review: any) => (
                      <ReviewCard key={review.id} review={review} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'favorites':
        return (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h1>{t('myFavorites')}</h1>
              {favoriteBooks.length > 0 && (
                <div className="flex items-center gap-2">
                  <ArrowUpDown className="w-4 h-4 text-muted-foreground" />
                  <Select value={sortBy} onValueChange={(value: 'rating' | 'newest' | 'alphabet') => {
                    setSortBy(value);
                    setFavoritesPage(1);
                  }}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rating">{t('sortPopular')}</SelectItem>
                      <SelectItem value="newest">{t('sortNewest')}</SelectItem>
                      <SelectItem value="alphabet">{t('sortAlphabet')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
            {favoriteBooks.length === 0 ? (
              <Card className="p-12 text-center">
                <Heart className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">{t('noFavorites')}</p>
              </Card>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                  {paginatedFavoriteBooks.map(book => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>

                {/* Pagination */}
                {getTotalPages(favoriteBooks.length) > 1 && (
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious 
                          onClick={() => {
                            setFavoritesPage(Math.max(1, favoritesPage - 1));
                            scrollToTop();
                          }}
                          className={favoritesPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                        />
                      </PaginationItem>
                      
                      {Array.from({ length: getTotalPages(favoriteBooks.length) }, (_, i) => i + 1).map(page => (
                        <PaginationItem key={page}>
                          <PaginationLink
                            onClick={() => {
                              setFavoritesPage(page);
                              scrollToTop();
                            }}
                            isActive={favoritesPage === page}
                            className="cursor-pointer"
                          >
                            {page}
                          </PaginationLink>
                        </PaginationItem>
                      ))}
                      
                      <PaginationItem>
                        <PaginationNext 
                          onClick={() => {
                            setFavoritesPage(Math.min(getTotalPages(favoriteBooks.length), favoritesPage + 1));
                            scrollToTop();
                          }}
                          className={favoritesPage === getTotalPages(favoriteBooks.length) ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                )}
              </>
            )}
          </div>
        );

      case 'forum':
        return (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h1>{t('forumTitle')}</h1>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex items-center gap-2">
                  <ArrowUpDown className="w-4 h-4 text-muted-foreground" />
                  <Select value={forumSortBy} onValueChange={(value: 'newest' | 'popular' | 'alphabet') => {
                    setForumSortBy(value);
                    setForumPage(1);
                  }}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">{t('sortNewest')}</SelectItem>
                      <SelectItem value="popular">{t('sortPopular')}</SelectItem>
                      <SelectItem value="alphabet">{t('sortAlphabet')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button 
                  className="bg-[#512BD4] hover:bg-[#4024a8] w-full sm:w-auto"
                  onClick={() => {
                    if (!isLoggedIn) {
                      toast.error(t('loginToCreateThread'));
                      setShowLoginDialog(true);
                    } else {
                      setShowCreateThread(true);
                    }
                  }}
                >
                  {t('createThread')}
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {paginatedForumThreads.map(thread => (
                <Card key={thread.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => handleThreadClick(thread)}>
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex gap-3 sm:gap-4">
                      {/* Voting section */}
                      <div className="flex flex-col items-center gap-1 min-w-[48px] sm:min-w-[60px]">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-7 w-7 sm:h-8 sm:w-8 p-0"
                          onClick={(e) => {
                            e.stopPropagation();
                            toast.success('Upvoted!');
                          }}
                        >
                          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
                        </Button>
                        <span className="font-semibold text-base sm:text-lg">{thread.upvotes - thread.downvotes}</span>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-7 w-7 sm:h-8 sm:w-8 p-0"
                          onClick={(e) => {
                            e.stopPropagation();
                            toast.success('Downvoted!');
                          }}
                        >
                          <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5" />
                        </Button>
                      </div>
                      
                      {/* Content section */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start sm:items-center gap-2 mb-2 flex-wrap">
                          <Badge variant={
                            thread.tag === 'Spoiler' ? 'destructive' :
                            thread.tag === 'Gợi ý' ? 'default' : 'secondary'
                          } className="text-xs">
                            {thread.tag}
                          </Badge>
                          {pinnedThreads.includes(thread.id) && (
                            <Badge className="gap-1 text-xs bg-[#512BD4] hover:bg-[#4024a8]">
                              <Pin className="w-3 h-3" />
                              {language === 'vi' ? 'Đã ghim' : 'Pinned'}
                            </Badge>
                          )}
                          {thread.isPinned && (
                            <Badge variant="outline" className="gap-1 text-xs">
                              <Pin className="w-3 h-3" />
                              {language === 'vi' ? 'Ghim' : 'Pinned'}
                            </Badge>
                          )}
                          {thread.isLocked && (
                            <Badge variant="outline" className="gap-1 text-xs">
                              <Lock className="w-3 h-3" />
                              {language === 'vi' ? 'Đã khóa' : 'Locked'}
                            </Badge>
                          )}
                        </div>
                        <h2 className="text-lg sm:text-xl mb-2 hover:text-[#512BD4] transition-colors line-clamp-2">{thread.title}</h2>
                        <p className="text-muted-foreground mb-3 line-clamp-2 text-sm sm:text-base">{thread.content}</p>
                        <div className="flex items-center justify-between gap-2 sm:gap-4">
                          <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground flex-wrap">
                            <div className="flex items-center gap-1">
                              <User className="w-3 h-3 sm:w-4 sm:h-4" />
                              {getUserProfile(thread.userId) ? (
                                <UserHoverCard
                                  userId={thread.userId}
                                  username={getUserProfile(thread.userId)!.username}
                                  fullName={getUserProfile(thread.userId)!.fullName}
                                  bio={getUserProfile(thread.userId)!.bio}
                                  reviewCount={getUserProfile(thread.userId)!.reviewCount}
                                  commentCount={getUserProfile(thread.userId)!.commentCount}
                                  followersCount={getUserProfile(thread.userId)!.followersCount}
                                  isLoggedIn={isLoggedIn}
                                  isCurrentUser={isLoggedIn && thread.userId === '1'}
                                  language={language}
                                  onViewProfile={() => handleUserClick(thread.userId)}
                                >
                                  <span 
                                    className="cursor-pointer hover:text-[#512BD4] hover:underline"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleUserClick(thread.userId);
                                    }}
                                  >
                                    {thread.username || 'Ẩn danh'}
                                  </span>
                                </UserHoverCard>
                              ) : (
                                <span className="">{thread.username || 'Ẩn danh'}</span>
                              )}
                            </div>
                            <span className="hidden sm:inline">•</span>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                              <span className="hidden sm:inline">{formatDateTime(thread.createdAt)}</span>
                              <span className="sm:hidden">{formatDateTimeShort(thread.createdAt)}</span>
                            </div>
                            <span className="hidden sm:inline">•</span>
                            <div className="flex items-center gap-1">
                              <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4" />
                              <span>{thread.commentCount}</span>
                            </div>
                            <span className="hidden md:inline">•</span>
                            <div className="hidden md:flex items-center gap-1">
                              <Eye className="w-4 h-4" />
                              <span>{thread.viewCount} {t('views')}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                togglePinThread(thread.id);
                              }}
                              className={`shrink-0 h-8 w-8 p-0 ${pinnedThreads.includes(thread.id) ? 'text-[#512BD4]' : ''}`}
                              title={pinnedThreads.includes(thread.id) 
                                ? (language === 'vi' ? 'Bỏ ghim' : 'Unpin') 
                                : (language === 'vi' ? 'Ghim lên đầu' : 'Pin to top')}
                            >
                              <Pin className={`w-4 h-4 sm:w-5 sm:h-5 ${pinnedThreads.includes(thread.id) ? 'fill-current' : ''}`} />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleSaveThread(thread.id);
                              }}
                              className={`shrink-0 h-8 w-8 p-0 ${savedThreads.includes(thread.id) ? 'text-[#512BD4]' : ''}`}
                            >
                              <Bookmark className={`w-4 h-4 sm:w-5 sm:h-5 ${savedThreads.includes(thread.id) ? 'fill-current' : ''}`} />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            {getTotalPages(threads.length, forumItemsPerPage) > 1 && (
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious 
                      onClick={() => {
                        setForumPage(Math.max(1, forumPage - 1));
                        scrollToTop();
                      }}
                      className={forumPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                    />
                  </PaginationItem>
                  
                  {Array.from({ length: getTotalPages(threads.length, forumItemsPerPage) }, (_, i) => i + 1).map(page => {
                    const totalPages = getTotalPages(threads.length, forumItemsPerPage);
                    // Show first page, last page, current page, and pages around current
                    if (
                      page === 1 || 
                      page === totalPages || 
                      (page >= forumPage - 1 && page <= forumPage + 1)
                    ) {
                      return (
                        <PaginationItem key={page}>
                          <PaginationLink
                            onClick={() => {
                              setForumPage(page);
                              scrollToTop();
                            }}
                            isActive={forumPage === page}
                            className="cursor-pointer"
                          >
                            {page}
                          </PaginationLink>
                        </PaginationItem>
                      );
                    } else if (page === forumPage - 2 || page === forumPage + 2) {
                      return (
                        <PaginationItem key={page}>
                          <PaginationEllipsis />
                        </PaginationItem>
                      );
                    }
                    return null;
                  })}
                  
                  <PaginationItem>
                    <PaginationNext 
                      onClick={() => {
                        setForumPage(Math.min(getTotalPages(threads.length, forumItemsPerPage), forumPage + 1));
                        scrollToTop();
                      }}
                      className={forumPage === getTotalPages(threads.length, forumItemsPerPage) ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            )}
          </div>
        );

      case 'forum-thread':
        if (!selectedThread) return null;
        
        return (
          <div className="space-y-6">
            <Button variant="ghost" onClick={() => setCurrentPage('forum')} className="gap-2">
              ← {t('back')}
            </Button>

            <Card>
              <CardHeader className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start sm:items-center gap-2 mb-2 flex-wrap">
                      <Badge variant={
                        selectedThread.tag === 'Spoiler' ? 'destructive' :
                        selectedThread.tag === 'Gợi ý' ? 'default' : 'secondary'
                      } className="text-xs">
                        {selectedThread.tag}
                      </Badge>
                      {selectedThread.isPinned && (
                        <Badge variant="outline" className="gap-1 text-xs">
                          <Pin className="w-3 h-3" />
                          {language === 'vi' ? 'Ghim' : 'Pinned'}
                        </Badge>
                      )}
                      {selectedThread.isLocked && (
                        <Badge variant="outline" className="gap-1 text-xs">
                          <Lock className="w-3 h-3" />
                          {language === 'vi' ? 'Đã khóa' : 'Locked'}
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-xl sm:text-2xl">{selectedThread.title}</CardTitle>
                    <CardDescription className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2">
                      {getUserProfile(selectedThread.userId) ? (
                        <UserHoverCard
                          userId={selectedThread.userId}
                          username={getUserProfile(selectedThread.userId)!.username}
                          fullName={getUserProfile(selectedThread.userId)!.fullName}
                          bio={getUserProfile(selectedThread.userId)!.bio}
                          reviewCount={getUserProfile(selectedThread.userId)!.reviewCount}
                          commentCount={getUserProfile(selectedThread.userId)!.commentCount}
                          followersCount={getUserProfile(selectedThread.userId)!.followersCount}
                          isLoggedIn={isLoggedIn}
                          isCurrentUser={isLoggedIn && selectedThread.userId === '1'}
                          language={language}
                          onViewProfile={() => handleUserClick(selectedThread.userId)}
                        >
                          <span 
                            className="cursor-pointer hover:text-[#512BD4] hover:underline font-medium text-sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleUserClick(selectedThread.userId);
                            }}
                          >
                            {selectedThread.author}
                          </span>
                        </UserHoverCard>
                      ) : (
                        <span className="text-sm">{selectedThread.author}</span>
                      )}
                      <span className="text-sm">{formatDateTime(selectedThread.createdAt)}</span>
                    </CardDescription>
                  </div>
                  {isLoggedIn && (
                    <div className="flex flex-wrap gap-2">
                      {/* Pin / Unpin */}
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 flex-1 sm:flex-initial text-xs sm:text-sm"
                        onClick={() => {
                          toast.success(
                            selectedThread.isPinned
                              ? (language === 'vi' ? 'Đã bỏ ghim bài viết' : 'Thread unpinned')
                              : (language === 'vi' ? 'Đã ghim bài viết' : 'Thread pinned')
                          );
                        }}
                      >
                        <Pin className="w-3 h-3 sm:w-4 sm:h-4" />
                        {selectedThread.isPinned
                          ? (language === 'vi' ? 'Bỏ ghim' : 'Unpin')
                          : (language === 'vi' ? 'Ghim' : 'Pin')}
                      </Button>

                      {/* Lock / Unlock */}
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 flex-1 sm:flex-initial text-xs sm:text-sm"
                        onClick={() => {
                          toast.success(
                            selectedThread.isLocked
                              ? (language === 'vi' ? 'Đã mở khóa bài viết' : 'Thread unlocked')
                              : (language === 'vi' ? 'Đã khóa bài viết' : 'Thread locked')
                          );
                        }}
                      >
                        {selectedThread.isLocked
                          ? <Unlock className="w-3 h-3 sm:w-4 sm:h-4" />
                          : <Lock className="w-3 h-3 sm:w-4 sm:h-4" />}
                        {selectedThread.isLocked
                          ? (language === 'vi' ? 'Mở khóa' : 'Unlock')
                          : (language === 'vi' ? 'Khóa' : 'Lock')}
                      </Button>

                      {/* Edit & Delete – đưa vào chung nhóm với 2 nút trên */}
                      {isLoggedIn &&
                        currentUser &&
                        (currentUser.id === selectedThread.userId ||
                          currentUser.username === selectedThread.username) && (
                          <>
                            <Button
                              variant="outline"
                              size="sm"
                              className="gap-2 flex-1 sm:flex-initial text-xs sm:text-sm"
                              onClick={() => handleEditThread(selectedThread)}
                            >
                              <Edit2 className="w-3 h-3 sm:w-4 sm:h-4" />
                              {t('edit')}
                            </Button>

                            <Button
                              variant="destructive"
                              size="sm"
                              className="gap-2 flex-1 sm:flex-initial text-xs sm:text-sm bg-[#EF4444] hover:bg-[#DC2626]"
                              onClick={() => handleDeleteThread(selectedThread.id || '')}
                            >
                              <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                              {t('delete')}
                            </Button>
                          </>
                        )}
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="p-4 sm:p-6">
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">{selectedThread.content}</p>
                </div>
                <Separator className="my-4" />
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground flex-wrap">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <ThumbsUp className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>{selectedThread.upvotes}</span>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-2">
                      <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>{selectedThread.commentCount} {t('comments')}</span>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-2">
                      <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>{selectedThread.viewCount}</span>
                    </div>
                  </div>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <Button
                      variant={pinnedThreads.includes(selectedThread.id) ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => togglePinThread(selectedThread.id)}
                      className={`gap-2 flex-1 sm:flex-initial text-xs sm:text-sm ${pinnedThreads.includes(selectedThread.id) ? 'bg-[#512BD4] hover:bg-[#4024a8]' : ''}`}
                    >
                      <Pin className={`w-3 h-3 sm:w-4 sm:h-4 ${pinnedThreads.includes(selectedThread.id) ? 'fill-current' : ''}`} />
                      {pinnedThreads.includes(selectedThread.id)
                        ? language === 'vi' ? 'Đã ghim' : 'Pinned'
                        : language === 'vi' ? 'Ghim lên đầu' : 'Pin to top'
                      }
                    </Button>
                    <Button
                      variant={savedThreads.includes(selectedThread.id) ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => toggleSaveThread(selectedThread.id)}
                      className={`gap-2 flex-1 sm:flex-initial text-xs sm:text-sm ${savedThreads.includes(selectedThread.id) ? 'bg-[#512BD4] hover:bg-[#4024a8]' : ''}`}
                    >
                      <Bookmark className={`w-3 h-3 sm:w-4 sm:h-4 ${savedThreads.includes(selectedThread.id) ? 'fill-current' : ''}`} />
                      {savedThreads.includes(selectedThread.id)
                        ? language === 'vi' ? 'Đã lưu' : 'Saved'
                        : language === 'vi' ? 'Lưu bài viết' : 'Save Thread'
                      }
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <h3 className="text-lg sm:text-xl">{t('comments')} ({comments.length})</h3>
              {comments.map(post => (
                <Card key={post.id}>
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <Avatar className="w-8 h-8 sm:w-10 sm:h-10">
                        <AvatarFallback>{(post.username || '?')[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0 space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            {getUserProfile(post.userId) ? (
                              <UserHoverCard
                                userId={post.userId}
                                username={getUserProfile(post.userId)!.username}
                                fullName={getUserProfile(post.userId)!.fullName}
                                bio={getUserProfile(post.userId)!.bio}
                                reviewCount={getUserProfile(post.userId)!.reviewCount}
                                commentCount={getUserProfile(post.userId)!.commentCount}
                                followersCount={getUserProfile(post.userId)!.followersCount}
                                isLoggedIn={isLoggedIn}
                                isCurrentUser={isLoggedIn && post.userId === '1'}
                                language={language}
                                onViewProfile={() => handleUserClick(post.userId)}
                              >
                                <span 
                                  className="font-medium cursor-pointer hover:text-[#512BD4] hover:underline text-sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleUserClick(post.userId);
                                  }}
                                >
                                  {post.username}
                                </span>
                              </UserHoverCard>
                            ) : (
                              <span className="font-medium text-sm">{post.username}</span>
                            )}
                            <span className="text-xs sm:text-sm text-muted-foreground">{formatRelativeTime(post.createdAt || post.date || '')}</span>
                          </div>
                          {isLoggedIn && currentUser && post.userId === currentUser.id && (
                            <div className="flex items-center gap-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEditComment(post)}
                                className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 h-7 sm:h-8 px-2"
                              >
                                <Edit2 className="w-3 h-3 sm:w-4 sm:h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteComment(post.id)}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50 h-7 sm:h-8 px-2"
                              >
                                <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                              </Button>
                            </div>
                          )}
                        </div>
                        <p className="text-sm sm:text-base leading-relaxed">{post.content}</p>
                        <div className="flex items-center gap-1 sm:gap-2 pt-2 flex-wrap">
                          <div className="flex items-center gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 sm:h-8 px-1 sm:px-2 hover:bg-green-50 hover:text-green-700"
                              onClick={() => toast.success(language === 'vi' ? 'Đã upvote!' : 'Upvoted!')}
                            >
                              <ArrowUp className="w-3 h-3 sm:w-4 sm:h-4" />
                            </Button>
                            <span className="text-xs sm:text-sm font-medium min-w-[1.5rem] sm:min-w-[2rem] text-center">
                              {(post.upvotes || 0) - (post.downvotes || 0)}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 sm:h-8 px-1 sm:px-2 hover:bg-red-50 hover:text-red-700"
                              onClick={() => toast.success(language === 'vi' ? 'Đã downvote!' : 'Downvoted!')}
                            >
                              <ArrowDown className="w-3 h-3 sm:w-4 sm:h-4" />
                            </Button>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 sm:h-8 px-2 sm:px-3 gap-1 hover:bg-blue-50 hover:text-blue-700"
                            onClick={() => toast.info(language === 'vi' ? 'Tính năng reply đang được phát triển' : 'Reply feature coming soon')}
                          >
                            <Reply className="w-3 h-3 sm:w-4 sm:h-4" />
                            <span className="text-xs sm:text-sm">{t('reply')}</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`h-7 sm:h-8 px-2 sm:px-3 gap-1 ${savedComments.includes(post.id) ? 'text-[#512BD4] bg-purple-50' : 'hover:bg-purple-50 hover:text-[#512BD4]'}`}
                            onClick={() => toggleSaveComment(post.id)}
                          >
                            <Bookmark className={`w-3 h-3 sm:w-4 sm:h-4 ${savedComments.includes(post.id) ? 'fill-current' : ''}`} />
                            <span className="text-xs sm:text-sm">
                              {savedComments.includes(post.id)
                                ? language === 'vi' ? 'Đã lưu' : 'Saved'
                                : language === 'vi' ? 'Lưu' : 'Save'
                              }
                            </span>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {selectedThread.isLocked ? (
              <Card className="p-6 text-center bg-muted/50">
                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                  <Lock className="w-5 h-5" />
                  <p>{language === 'vi' ? 'Bài viết này đã bị khóa. Không thể thêm bình luận mới.' : 'This thread is locked. New comments are not allowed.'}</p>
                </div>
              </Card>
            ) : isLoggedIn ? (
              <Card>
                <CardContent className="p-6">
                  <Textarea 
                    placeholder={t('commentPlaceholder')} 
                    className="mb-4" 
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                  />
                  <Button 
                    className="bg-[#512BD4] hover:bg-[#4024a8]"
                    onClick={handlePostComment}
                    disabled={createCommentLoading || !newComment.trim()}
                  >
                    {createCommentLoading ? 'Posting...' : t('submitComment')}
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="p-6 text-center">
                <p className="text-muted-foreground mb-4">{t('loginToComment')}</p>
                <Button onClick={() => setShowLoginDialog(true)} className="bg-[#512BD4] hover:bg-[#4024a8]">
                  {t('login')}
                </Button>
              </Card>
            )}
          </div>
        );

      case 'profile':
        return (
          <div className="space-y-6">
            <h1>{t('myProfile')}</h1>
            
            {isLoggedIn ? (
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row items-center gap-6">
                      <div className="relative">
                        <Avatar className="w-24 h-24">
                          {avatarPreview ? (
                            <AvatarImage src={avatarPreview} alt={profileData.fullName} />
                          ) : profileData.avatarUrl ? (
                            <AvatarImage src={profileData.avatarUrl} alt={profileData.fullName} />
                          ) : (
                            <AvatarFallback className="text-2xl">{profileData.fullName.charAt(0)}</AvatarFallback>
                          )}
                        </Avatar>
                        {isEditingProfile && (
                          <>
                            <input
                              type="file"
                              id="avatar-input"
                              accept="image/*"
                              onChange={handleAvatarChange}
                              className="hidden"
                            />
                            <Button
                              size="sm"
                              className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs h-7 bg-[#512BD4] hover:bg-[#4024a8]"
                              onClick={() => document.getElementById('avatar-input')?.click()}
                              disabled={uploadingAvatar}
                            >
                              {uploadingAvatar ? 'Uploading...' : t('changeAvatar')}
                            </Button>
                            {avatarFile && (
                              <Button
                                size="sm"
                                variant="outline"
                                className="absolute -bottom-2 -right-8 text-xs h-7"
                                onClick={uploadAvatarToServer}
                                disabled={uploadingAvatar}
                              >
                                {uploadingAvatar ? 'Saving...' : 'Save'}
                              </Button>
                            )}
                          </>
                        )}
                      </div>
                      <div className="flex-1 text-center sm:text-left">
                        <h2>{profileData.fullName}</h2>
                        <p className="text-muted-foreground">@{profileData.username}</p>
                        <p className="text-sm text-muted-foreground">{profileData.email}</p>
                        {profileData.bio && !isEditingProfile && (
                          <p className="text-sm mt-2 text-gray-600 dark:text-gray-400">{profileData.bio}</p>
                        )}
                        <div className="flex flex-wrap items-center gap-3 sm:gap-6 mt-3 text-xs sm:text-sm justify-center sm:justify-start">
                          <div className="flex items-center gap-1">
                            <Book className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />
                            <span><strong>{reviews.length}</strong> {language === 'vi' ? 'đánh giá' : 'reviews'}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />
                            <span><strong>{threads.slice(0, 2).length}</strong> {language === 'vi' ? 'bài viết' : 'posts'}</span>
                          </div>
                          <div 
                            className="flex items-center gap-1 cursor-pointer hover:text-[#512BD4]"
                            onClick={() => toast.info(language === 'vi' ? 'Tính năng xem danh sách đang theo dõi' : 'View following list')}
                          >
                            <Users className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />
                            <span><strong>{followingCount}</strong> <span className="hidden xs:inline">{language === 'vi' ? 'đang theo dõi' : 'following'}</span></span>
                          </div>
                          <div 
                            className="flex items-center gap-1 cursor-pointer hover:text-[#512BD4]"
                            onClick={() => toast.info(language === 'vi' ? 'Tính năng xem danh sách người theo dõi' : 'View followers list')}
                          >
                            <Users className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />
                            <span><strong>{followersCount}</strong> <span className="hidden xs:inline">{language === 'vi' ? 'người theo dõi' : 'followers'}</span></span>
                          </div>
                        </div>
                      </div>
                      {!isEditingProfile && (
                        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                          <Button
                            onClick={() => {
                              setIsEditingProfile(true);
                              setActiveProfileTab('info'); // Chuyển về tab info
                            }}
                            variant="outline"
                            className="gap-2 w-full sm:w-auto"
                          >
                            <Edit2 className="w-4 h-4" />
                            {t('editProfile')}
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <Tabs value={activeProfileTab} onValueChange={setActiveProfileTab}>
                  <div className="w-full overflow-x-auto scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
                    <TabsList className="inline-flex md:grid w-auto md:w-full md:grid-cols-5 h-auto min-w-max">
                      <TabsTrigger value="info" className="text-xs md:text-sm whitespace-nowrap">{t('accountInfo')}</TabsTrigger>
                      <TabsTrigger value="reviews" className="text-xs md:text-sm whitespace-nowrap">{t('myReviews')}</TabsTrigger>
                      <TabsTrigger value="favorites" className="text-xs md:text-sm whitespace-nowrap">{t('myFavoriteBooks')}</TabsTrigger>
                      <TabsTrigger value="savedThreads" className="text-xs md:text-sm whitespace-nowrap">{language === 'vi' ? 'Bài viết đã lưu' : 'Saved Threads'}</TabsTrigger>
                      <TabsTrigger value="savedComments" className="text-xs md:text-sm whitespace-nowrap">{language === 'vi' ? 'Bình luận đã lưu' : 'Saved Comments'}</TabsTrigger>
                    </TabsList>
                  </div>
                  
                  <TabsContent value="info">
                    {isEditingProfile ? (
                      <Card>
                        <CardContent className="p-6">
                          <form onSubmit={handleSaveProfile} className="space-y-6">
                            <div className="space-y-4">
                              <h3>{t('accountInfo')}</h3>
                              <Separator />
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <Label htmlFor="username">{t('username')}</Label>
                                  <Input
                                    id="username"
                                    value={profileData.username}
                                    onChange={(e) => setProfileData({ ...profileData, username: e.target.value })}
                                    placeholder="nguyenvana"
                                  />
                                </div>
                                
                                <div>
                                  <Label htmlFor="fullName">{t('fullName')}</Label>
                                  <Input
                                    id="fullName"
                                    value={profileData.fullName}
                                    onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value })}
                                    placeholder={language === 'vi' ? 'Nguyễn Văn A' : 'John Doe'}
                                    required
                                  />
                                </div>
                                
                                <div>
                                  <Label htmlFor="email">{t('email')}</Label>
                                  <Input
                                    id="email"
                                    type="email"
                                    value={profileData.email}
                                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                                    placeholder="you@example.com"
                                    required
                                  />
                                </div>
                                
                                <div>
                                  <Label htmlFor="phoneNumber">{t('phoneNumber')}</Label>
                                  <Input
                                    id="phoneNumber"
                                    type="tel"
                                    value={profileData.phoneNumber}
                                    onChange={(e) => setProfileData({ ...profileData, phoneNumber: e.target.value })}
                                    placeholder="0123456789"
                                  />
                                </div>
                              </div>
                            </div>

                            <div className="space-y-4">
                              <h3>{t('personalInfo')}</h3>
                              <Separator />
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <Label htmlFor="birthDate">{t('birthDate')}</Label>
                                  <Input
                                    id="birthDate"
                                    type="date"
                                    value={profileData.birthDate}
                                    onChange={(e) => setProfileData({ ...profileData, birthDate: e.target.value })}
                                  />
                                </div>
                                
                                <div>
                                  <Label htmlFor="gender">{t('gender')}</Label>
                                  <Select 
                                    value={profileData.gender} 
                                    onValueChange={(value) => setProfileData({ ...profileData, gender: value })}
                                  >
                                    <SelectTrigger>
                                      <SelectValue placeholder={t('selectGender')} />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="male">{t('male')}</SelectItem>
                                      <SelectItem value="female">{t('female')}</SelectItem>
                                      <SelectItem value="other">{t('other')}</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>
                              
                              <div>
                                <Label htmlFor="bio">{t('bio')}</Label>
                                <Textarea
                                  id="bio"
                                  value={profileData.bio}
                                  onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                                  placeholder={language === 'vi' ? 'Giới thiệu về bản thân...' : 'Tell us about yourself...'}
                                  rows={4}
                                />
                              </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                              <Button
                                type="button"
                                variant="outline"
                                onClick={handleCancelEditProfile}
                                className="flex-1"
                              >
                                {t('cancel')}
                              </Button>
                              <Button
                                type="submit"
                                className="flex-1 bg-[#512BD4] hover:bg-[#4024a8]"
                              >
                                {t('saveProfile')}
                              </Button>
                            </div>
                          </form>
                        </CardContent>
                      </Card>
                    ) : (
                      <Card>
                        <CardContent className="p-6 m-[0px]">
                          <div className="space-y-6">
                            <div>
                              <h3 className="mb-4">{t('accountInfo')}</h3>
                              <Separator className="mb-4" />
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <p className="text-sm text-muted-foreground">{t('username')}</p>
                                  <p>@{profileData.username}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-muted-foreground">{t('fullName')}</p>
                                  <p>{profileData.fullName}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-muted-foreground">{t('email')}</p>
                                  <p>{profileData.email}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-muted-foreground">{t('phoneNumber')}</p>
                                  <p>{profileData.phoneNumber || '-'}</p>
                                </div>
                              </div>
                            </div>

                            <div>
                              <h3 className="mb-4">{t('personalInfo')}</h3>
                              <Separator className="mb-4" />
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <p className="text-sm text-muted-foreground">{t('birthDate')}</p>
                                  <p>{profileData.birthDate ? new Date(profileData.birthDate).toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '-'}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-muted-foreground">{t('gender')}</p>
                                  <p>{profileData.gender === 'male' ? t('male') : profileData.gender === 'female' ? t('female') : profileData.gender === 'other' ? t('other') : '-'}</p>
                                </div>
                              </div>
                              
                              {profileData.bio && (
                                <div className="mt-4">
                                  <p className="text-sm text-muted-foreground">{t('bio')}</p>
                                  <p className="mt-1">{profileData.bio}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </TabsContent>
                  
                  <TabsContent value="reviews" className="space-y-4 pb-20 sm:pb-0">
                    {(() => {
                      const userReviews = Array.isArray(reviews) 
                        ? reviews.filter(review => review.userId === currentUser?.id)
                        : [];
                      
                      return userReviews.length > 0 ? (
                        userReviews.map(review => (
                          <ReviewCard key={review.id} review={review} clickable={true} />
                        ))
                      ) : (
                        <Card className="p-12 text-center">
                          <Star className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                          <p className="text-muted-foreground">{t('noReviewsYet')}</p>
                        </Card>
                      );
                    })()}
                  </TabsContent>
                  
                  <TabsContent value="favorites" className="pb-20 sm:pb-0">
                    {favoriteBooks.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {favoriteBooks.map((book, index) => (
                          <BookCard key={book.id || index} book={book} />
                        ))}
                      </div>
                    ) : (
                      <Card className="p-12 text-center">
                        <Heart className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                        <p className="text-muted-foreground">{t('noFavorites')}</p>
                      </Card>
                    )}
                  </TabsContent>
                  
                  <TabsContent value="savedThreads" className="space-y-4 pb-20 sm:pb-0">
                    {savedThreads.length > 0 ? (
                      threads.filter(thread => savedThreads.includes(thread.id)).map(thread => (
                        <Card 
                          key={thread.id}
                          className="hover:shadow-md transition-shadow cursor-pointer"
                          onClick={() => handleThreadClick(thread)}
                        >
                          <CardContent className="p-4 sm:p-6">
                            <div className="flex flex-col gap-3">
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-start sm:items-center gap-2 mb-2 flex-wrap">
                                    <Badge variant={
                                      thread.tag === 'Spoiler' ? 'destructive' :
                                      thread.tag === 'Gợi ý' ? 'default' : 'secondary'
                                    } className="text-xs">
                                      {thread.tag}
                                    </Badge>
                                    {thread.isPinned && (
                                      <Badge variant="outline" className="gap-1 text-xs">
                                        <Pin className="w-3 h-3" />
                                        {language === 'vi' ? 'Ghim' : 'Pinned'}
                                      </Badge>
                                    )}
                                    {thread.isLocked && (
                                      <Badge variant="outline" className="gap-1 text-xs">
                                        <Lock className="w-3 h-3" />
                                        {language === 'vi' ? 'Đã khóa' : 'Locked'}
                                      </Badge>
                                    )}
                                  </div>
                                  <h3 className="mb-2 text-base sm:text-lg">{thread.title}</h3>
                                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 line-clamp-2">{thread.content}</p>
                                  <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground flex-wrap">
                                      <User className="w-3 h-3 sm:w-4 sm:h-4" />
                                      <span className="truncate max-w-[100px] sm:max-w-none">{thread.username}</span>

                                    <span className="hidden sm:inline">•</span>
                                    <p className="hidden sm:block">{formatDateTime(thread.createdAt)}</p>
                                    <p className="sm:hidden">{formatDateTimeShort(thread.createdAt)}</p>
                                    <span className="hidden sm:inline">•</span>
                                    <p className="flex items-center gap-1">
                                      <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4" />
                                      {thread.commentCount}
                                    </p>
                                    <span className="hidden md:inline">•</span>
                                    <p className="flex items-center gap-1">
                                      <Calendar className="w-4 h-4" />
                                      {formatRelativeTime(thread.createdAt || '')}
                                    </p>
                                    <span className="hidden md:inline">•</span>
                                    <p className="hidden md:flex items-center gap-1">
                                      <Eye className="w-4 h-4" />
                                      {thread.viewCount}
                                    </p>
                                  </div>
                                </div>
                                {(() => {
                                  console.log('Forum Button Debug:', {
                                    currentUserId: currentUser?.id,
                                    threadUserId: thread.userId,
                                    isMatch: currentUser && currentUser.id === thread.userId
                                  });
                                  return null;
                                })()}
                                {currentUser && (currentUser.id === thread.userId || currentUser.username === thread.username) && (
                                  <div className="flex items-center gap-1">
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="h-8 w-8 p-0 text-muted-foreground hover:text-primary"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setEditingPost(thread);
                                        setNewThreadTitle(thread.title);
                                        setNewThreadContent(thread.content);
                                        setNewThreadTag(thread.tag);
                                        setShowEditPost(true);
                                      }}
                                    >
                                      <Edit2 className="w-4 h-4" />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setDeletingPostId(thread.id);
                                        setShowDeletePost(true);
                                      }}
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
                                  </div>
                                )}
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleSaveThread(thread.id);
                                  }}
                                  className="text-red-600 hover:text-red-700 hover:bg-red-50 hidden sm:flex h-9 w-9 p-0 shrink-0"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleSaveThread(thread.id);
                                }}
                                className="sm:hidden text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200 gap-2 h-9"
                              >
                                <Trash2 className="w-4 h-4" />
                                <span>{language === 'vi' ? 'Xóa khỏi danh sách' : 'Remove from list'}</span>
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))
                    ) : (
                      <Card className="p-12 text-center">
                        <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                        <p className="text-muted-foreground">{language === 'vi' ? 'Chưa có bài viết đã lưu' : 'No saved threads yet'}</p>
                      </Card>
                    )}
                  </TabsContent>

                  <TabsContent value="savedComments" className="space-y-4 pb-20 sm:pb-0">
                    {savedComments.length > 0 ? (
                      comments.filter(comment => savedComments.includes(comment.id)).map(comment => (
                        <Card 
                          key={comment.id}
                          className="hover:shadow-md transition-shadow cursor-pointer"
                          onClick={() => handleSavedCommentClick(comment)}
                        >
                          <CardContent className="p-4 sm:p-6">
                            <div className="flex flex-col gap-3">
                              <div className="flex items-start gap-3 sm:gap-4">
                                <Avatar className="w-8 h-8 sm:w-10 sm:h-10">
                                  <AvatarFallback>{comment.username?.[0] || '?'}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between mb-2 gap-2">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span className="font-medium text-sm sm:text-base">{comment.username}</span>
                                      <span className="text-xs sm:text-sm text-muted-foreground">{formatRelativeTime(comment.createdAt || (comment as any).date || '')}</span>
                                    </div>
                                    {currentUser && currentUser.id === comment.userId && (
                                      <div className="flex items-center gap-1">
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          className="h-8 w-8 p-0 text-muted-foreground hover:text-primary"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleEditComment(comment);
                                          }}
                                        >
                                          <Edit2 className="w-4 h-4" />
                                        </Button>
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleDeleteComment(comment.id);
                                          }}
                                        >
                                          <Trash2 className="w-4 h-4" />
                                        </Button>
                                      </div>
                                    )}
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toggleSaveComment(comment.id);
                                      }}
                                      className="text-red-600 hover:text-red-700 hover:bg-red-50 hidden sm:flex h-9 w-9 p-0 shrink-0"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
                                  </div>
                                  <p className="text-sm sm:text-base leading-relaxed">{comment.content}</p>
                                  <div className="flex items-center gap-2 pt-2 text-xs sm:text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                      <ThumbsUp className="w-3 h-3 sm:w-4 sm:h-4" />
                                      <span>{comment.upvotes - comment.downvotes}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleSaveComment(comment.id);
                                }}
                                className="sm:hidden text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200 gap-2 h-9"
                              >
                                <Trash2 className="w-4 h-4" />
                                <span>{language === 'vi' ? 'Xóa khỏi danh sách' : 'Remove from list'}</span>
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))
                    ) : (
                      <Card className="p-12 text-center">
                        <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                        <p className="text-muted-foreground">{language === 'vi' ? 'Chưa có bình luận đã lưu' : 'No saved comments yet'}</p>
                      </Card>
                    )}
                  </TabsContent>
                </Tabs>
              </div>
            ) : (
              <Card className="p-12 text-center">
                <User className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 mb-4">Đăng nhập để xem trang cá nhân</p>
                <Button onClick={() => setShowLoginDialog(true)} className="bg-[#512BD4] hover:bg-[#4024a8]">
                  Đăng nhập
                </Button>
              </Card>
            )}
          </div>
        );

      case 'user-profile':
        if (!viewingUser) return null;
        
        const userReviews = reviews.filter(r => r.userId === viewingUser.id);
        const userThreads = threads.filter(t => t.userId === viewingUser.id);
        const isViewingCurrentUser = isLoggedIn && viewingUser.id === '1';
        
        return (
          <UserProfile
            user={viewingUser}
            isLoggedIn={isLoggedIn}
            isCurrentUser={isViewingCurrentUser}
            language={language}
            userReviews={userReviews}
            userThreads={userThreads}
            books={books}
            onBookClick={(book) => {
              setSelectedBook(book);
              setCurrentPage('book-detail');
            }}
            onThreadClick={(thread) => {
              setSelectedThread(thread);
              setCurrentPage('forum-thread');
            }}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background dark:bg-background">
      <Favicon />
      <Navigation />
      <MobileHeader />
      
      <main className="lg:ml-64 p-4 lg:p-8 pb-24 lg:pb-8 pt-20 lg:pt-8">
        <div className="max-w-7xl mx-auto">
          {renderPage()}
        </div>
      </main>

      <MobileNav />

      {/* Login/Register Dialog */}
      <Dialog open={showLoginDialog} onOpenChange={(open) => {
        setShowLoginDialog(open);
        if (!open) {
          // Reset form when closing
          setEmail('');
          setPassword('');
          setConfirmPassword('');
          setPasswordStrength(0);
        }
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{loginMode === 'login' ? t('loginTitle') : t('registerTitle')}</DialogTitle>
            <DialogDescription>
              {loginMode === 'login' ? (language === 'vi' ? 'Đăng nhập để trải nghiệm đầy đủ tính năng' : 'Login to access all features') : (language === 'vi' ? 'Tạo tài khoản mới' : 'Create a new account')}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={loginMode === 'login' ? handleLogin : handleRegister} className="space-y-4">
            {loginMode === 'register' && (
              <div>
                <Label htmlFor="fullname">{t('fullName')}</Label>
                <Input id="fullname" type="text" placeholder={language === 'vi' ? 'Nguyễn Văn A' : 'John Doe'} required />
              </div>
            )}

            <div>
              <Label htmlFor="email">{t('email')}</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="you@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>

            <div>
              <Label htmlFor="password">{t('password')}</Label>
              <div className="relative">
                <Input 
                  id="password" 
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => handlePasswordChange(e.target.value)}
                  className="pr-10"
                  required 
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              
              {loginMode === 'register' && password && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[0, 1, 2].map((level) => (
                      <div
                        key={level}
                        className={`h-1 flex-1 rounded-full transition-colors ${
                          passwordStrength > level
                            ? passwordStrength === 1
                              ? 'bg-red-500'
                              : passwordStrength === 2
                              ? 'bg-yellow-500'
                              : 'bg-green-500'
                            : 'bg-muted'
                        }`}
                      />
                    ))}
                  </div>
                  <p className={`text-xs ${
                    passwordStrength === 0 ? 'text-red-600' :
                    passwordStrength === 1 ? 'text-red-600' :
                    passwordStrength === 2 ? 'text-yellow-600' :
                    'text-green-600'
                  }`}>
                    {language === 'vi' ? 'Mật khẩu' : 'Password'} {passwordStrength === 0 ? (language === 'vi' ? 'quá yếu' : 'too weak') : passwordStrength === 1 ? (language === 'vi' ? 'yếu' : 'weak') : passwordStrength === 2 ? (language === 'vi' ? 'trung bình' : 'medium') : (language === 'vi' ? 'mạnh' : 'strong')}
                  </p>
                </div>
              )}
            </div>

            {loginMode === 'register' && (
              <div>
                <Label htmlFor="confirm-password">{t('confirmPassword')}</Label>
                <div className="relative">
                  <Input 
                    id="confirm-password" 
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="pr-10"
                    required 
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {confirmPassword && password !== confirmPassword && (
                  <p className="text-xs text-red-600 mt-1">{language === 'vi' ? 'Mật khẩu không khớp' : 'Passwords do not match'}</p>
                )}
              </div>
            )}

            {loginMode === 'register' && (
              <div className="flex items-start gap-2">
                <input 
                  type="checkbox" 
                  id="terms" 
                  className="mt-1"
                  required 
                />
                <Label htmlFor="terms" className="cursor-pointer">
                  {language === 'vi' ? 'Tôi đồng ý với ' : 'I agree to the '}<span className="text-[#512BD4] hover:underline">{language === 'vi' ? 'Điều khoản dịch vụ' : 'Terms of Service'}</span>
                </Label>
              </div>
            )}

            <div className="space-y-4 pt-2">
              <Button type="submit" className="w-full bg-[#512BD4] hover:bg-[#4024a8]">
                {loginMode === 'login' ? t('login') : t('register')}
              </Button>
              
              <div className="flex flex-col gap-2 items-center">
                <button
                  type="button"
                  onClick={() => {
                    setLoginMode(loginMode === 'login' ? 'register' : 'login');
                    setPassword('');
                    setEmail('');
                    setConfirmPassword('');
                    setPasswordStrength(0);
                  }}
                  className="text-sm text-[#512BD4] hover:underline"
                >
                  {loginMode === 'login' ? `${t('noAccount')} ${t('registerHere')}` : `${t('alreadyHaveAccount')} ${t('loginHere')}`}
                </button>
              </div>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Confirm Delete Review Dialog */}
      <Dialog open={showConfirmDelete} onOpenChange={setShowConfirmDelete}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              {t('confirmDeleteTitle')}
            </DialogTitle>
            <DialogDescription>
              {t('confirmDeleteDescription')}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-between gap-2">
            <Button
              variant="outline"
              onClick={() => setShowConfirmDelete(false)}
              className="flex-1"
            >
              {t('cancel')}
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteReview}
              className="flex-1 bg-[#EF4444] hover:bg-[#DC2626]"
            >
              {t('delete')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Confirm Delete Comment Dialog */}
      <Dialog open={showConfirmDeleteComment} onOpenChange={setShowConfirmDeleteComment}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              {language === 'vi' ? 'Xóa bình luận?' : 'Delete comment?'}
            </DialogTitle>
            <DialogDescription>
              {language === 'vi' ? 'Hành động này không thể hoàn tác. Bình luận của bạn sẽ bị xóa vĩnh viễn.' : 'This action cannot be undone. Your comment will be permanently deleted.'}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-between gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setShowConfirmDeleteComment(false);
                setDeletingCommentId(null);
              }}
              className="flex-1"
            >
              {t('cancel')}
            </Button>
            <Button
              variant="destructive"
              onClick={confirmDeleteComment}
              className="flex-1 bg-[#EF4444] hover:bg-[#DC2626]"
            >
              {t('delete')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Post Dialog */}
      <Dialog open={showEditPost} onOpenChange={setShowEditPost}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chỉnh sửa bài viết</DialogTitle>
            <DialogDescription>
              Cập nhật nội dung bài viết của bạn
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={async (e) => {
            e.preventDefault();
            if (!editingPost) return;
            try {
              await updatePost(editingPost.id, {
                title: newThreadTitle,
                content: newThreadContent,
                tag: newThreadTag as any
              });
              setShowEditPost(false);
              setEditingPost(null);
              setNewThreadTitle('');
              setNewThreadContent('');
              setNewThreadTag('Thảo luận');
              toast.success('Đã cập nhật bài viết!');
              refetchForumPosts();
              // Update selected thread if viewing it
              if (selectedThread && selectedThread.id === editingPost.id) {
                setSelectedThread({
                  ...selectedThread,
                  title: newThreadTitle,
                  content: newThreadContent,
                  tag: newThreadTag as any
                });
              }
            } catch (error) {
              toast.error('Không thể cập nhật bài viết');
            }
          }} className="space-y-4">
            <div>
              <Label htmlFor="edit-thread-title">Tiêu đề</Label>
              <Input
                id="edit-thread-title"
                value={newThreadTitle}
                onChange={(e) => setNewThreadTitle(e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="edit-thread-tag">Thẻ</Label>
              <Select value={newThreadTag} onValueChange={setNewThreadTag}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn thẻ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Thảo luận">Thảo luận</SelectItem>
                  <SelectItem value="Hỏi đáp">Hỏi đáp</SelectItem>
                  <SelectItem value="Review">Review</SelectItem>
                  <SelectItem value="Gợi ý">Gợi ý</SelectItem>
                  <SelectItem value="Spoiler">Spoiler</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="edit-thread-content">Nội dung</Label>
              <Textarea
                id="edit-thread-content"
                rows={6}
                className="min-h-[150px]"
                value={newThreadContent}
                onChange={(e) => setNewThreadContent(e.target.value)}
                required
              />
            </div>

            <DialogFooter className="gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowEditPost(false);
                  setEditingPost(null);
                }}
                className="flex-1 sm:flex-none"
              >
                Hủy
              </Button>
              <Button
                type="submit"
                className="bg-[#512BD4] hover:bg-[#4024a8] flex-1 sm:flex-none"
              >
                Cập nhật
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Post Dialog */}
      <Dialog open={showDeletePost} onOpenChange={setShowDeletePost}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              {t('confirmDeleteTitle')}
            </DialogTitle>
            <DialogDescription>
              {language === 'vi' ? 'Hành động này không thể hoàn tác. Bài viết của bạn sẽ bị xóa vĩnh viễn.' : 'This action cannot be undone. Your post will be permanently deleted.'}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-between gap-2">
            <Button
              variant="outline"
              onClick={() => setShowDeletePost(false)}
              className="flex-1"
            >
              {t('cancel')}
            </Button>
            <Button
              variant="destructive"
              onClick={confirmDeletePost}
              className="flex-1 bg-[#EF4444] hover:bg-[#DC2626]"
            >
              {t('delete')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Comment Dialog */}
      <Dialog open={showEditComment} onOpenChange={setShowEditComment}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chỉnh sửa bình luận</DialogTitle>
            <DialogDescription>
              Cập nhật nội dung bình luận của bạn
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={(e) => {
            e.preventDefault();
            setShowEditComment(false);
            setEditingComment(null);
            toast.success('Đã cập nhật bình luận!');
          }} className="space-y-4">
            <div>
              <Label htmlFor="edit-comment-content">Nội dung</Label>
              <Textarea
                id="edit-comment-content"
                defaultValue={editingComment?.content}
                placeholder="Viết bình luận của bạn..."
                rows={6}
                className="min-h-[120px]"
                required
              />
            </div>

            <DialogFooter className="gap-2 sm:gap-0">
              <Button 
                type="button"
                variant="outline"
                onClick={() => {
                  setShowEditComment(false);
                  setEditingComment(null);
                }}
                className="flex-1 sm:flex-none"
              >
                Hủy
              </Button>
              <Button 
                type="submit" 
                className="bg-[#512BD4] hover:bg-[#4024a8] flex-1 sm:flex-none"
              >
                Cập nhật
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Create Thread Dialog */}
      <Dialog open={showCreateThread} onOpenChange={(open) => {
        if (!open && hasUnsavedChanges) {
          setShowUnsavedChanges(true);
        } else {
          setShowCreateThread(open);
        }
      }}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Tạo chủ đề mới</DialogTitle>
            <DialogDescription>
              Chia sẻ câu hỏi hoặc bắt đầu cuộc thảo luận với cộng đồng
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={async (e) => {
            e.preventDefault();
            try {
              const newPost = await createPost({
                title: newThreadTitle,
                content: newThreadContent,
                tag: newThreadTag
              });
              
              // Optimistic update
              if (forumData?.items) {
                setForumData({
                  ...forumData,
                  items: [newPost, ...forumData.items]
                });
              }

              setShowCreateThread(false);
              setHasUnsavedChanges(false);
              setNewThreadTitle('');
              setNewThreadContent('');
              setNewThreadTag('Thảo luận');
              setNewThreadTag('Thảo luận');
              toast.success('Đã tạo chủ đề mới!');
              refetchForumPosts();
            } catch (error) {
              toast.error('Không thể tạo chủ đề');
              refetchForumPosts(); // Revert on error
            }
          }} className="space-y-4">
            <div>
              <Label htmlFor="thread-title">Tiêu đề</Label>
              <Input
                id="thread-title"
                placeholder='ex: Nên đọc "Atomic Habits" trước hay sau "Deep Work"?'
                value={newThreadTitle}
                onChange={(e) => {
                  setNewThreadTitle(e.target.value);
                  setHasUnsavedChanges(true);
                }}
                required
              />
            </div>

            <div>
              <Label htmlFor="thread-tag">Thẻ</Label>
              <Select value={newThreadTag} onValueChange={(value) => {
                setNewThreadTag(value);
                setHasUnsavedChanges(true);
              }}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn thẻ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Thảo luận">Thảo luận</SelectItem>
                  <SelectItem value="Hỏi đáp">Hỏi đáp</SelectItem>
                  <SelectItem value="Review">Review</SelectItem>
                  <SelectItem value="Gợi ý">Gợi ý</SelectItem>
                  <SelectItem value="Spoiler">Spoiler</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="thread-content">Nội dung</Label>
              <Textarea
                id="thread-content"
                placeholder="Chia sẻ suy nghĩ của bạn..."
                rows={6}
                className="min-h-[150px]"
                value={newThreadContent}
                onChange={(e) => {
                  setNewThreadContent(e.target.value);
                  setHasUnsavedChanges(true);
                }}
                required
              />
            </div>


            <DialogFooter className="gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  if (hasUnsavedChanges) {
                    setShowUnsavedChanges(true);
                  } else {
                    setShowCreateThread(false);
                  }
                }}
              >
                Hủy
              </Button>
              <Button type="submit" className="bg-[#512BD4] hover:bg-[#4024a8]">
                Tạo chủ đề
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Post Dialog */}
      <Dialog open={showEditPost} onOpenChange={setShowEditPost}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chỉnh sửa bài viết</DialogTitle>
            <DialogDescription>
              Cập nhật nội dung bài viết của bạn
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={async (e) => {
            e.preventDefault();
            if (!editingPost) return;
            try {
              // Optimistic update
              if (forumData?.items) {
                setForumData({
                  ...forumData,
                  items: forumData.items.map((p: any) => 
                    p.id === editingPost.id 
                      ? { ...p, title: newThreadTitle, content: newThreadContent, tag: newThreadTag }
                      : p
                  )
                });
              }

              await updatePost(editingPost.id, {
                title: newThreadTitle,
                content: newThreadContent,
                tag: newThreadTag
              });
              setShowEditPost(false);
              setEditingPost(null);
              setNewThreadTitle('');
              setNewThreadContent('');
              setNewThreadTag('Thảo luận');
              toast.success('Đã cập nhật bài viết!');
              refetchForumPosts();
            } catch (error) {
              toast.error('Không thể cập nhật bài viết');
              refetchForumPosts(); // Revert on error
            }
          }} className="space-y-4">
            <div>
              <Label htmlFor="edit-thread-title">Tiêu đề</Label>
              <Input
                id="edit-thread-title"
                value={newThreadTitle}
                onChange={(e) => setNewThreadTitle(e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="edit-thread-tag">Thẻ</Label>
              <Select value={newThreadTag} onValueChange={setNewThreadTag}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn thẻ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Thảo luận">Thảo luận</SelectItem>
                  <SelectItem value="Hỏi đáp">Hỏi đáp</SelectItem>
                  <SelectItem value="Review">Review</SelectItem>
                  <SelectItem value="Gợi ý">Gợi ý</SelectItem>
                  <SelectItem value="Spoiler">Spoiler</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="edit-thread-content">Nội dung</Label>
              <Textarea
                id="edit-thread-content"
                rows={6}
                className="min-h-[150px]"
                value={newThreadContent}
                onChange={(e) => setNewThreadContent(e.target.value)}
                required
              />
            </div>

            <DialogFooter className="gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowEditPost(false);
                  setEditingPost(null);
                }}
              >
                Hủy
              </Button>
              <Button type="submit" className="bg-[#512BD4] hover:bg-[#4024a8]">
                Cập nhật
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Post Confirmation Dialog */}
      <Dialog open={showDeletePost} onOpenChange={setShowDeletePost}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Xóa bài viết?</DialogTitle>
            <DialogDescription>
              Hành động này không thể hoàn tác. Bài viết sẽ bị xóa vĩnh viễn.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-between gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setShowDeletePost(false);
                setDeletingPostId(null);
              }}
              className="flex-1"
            >
              Hủy
            </Button>
            <Button
              variant="destructive"
              onClick={async () => {
                if (deletingPostId) {
                  try {
                    await deletePost(deletingPostId);
                    toast.success('Đã xóa bài viết');
                    refetchForumPosts();
                  } catch (error) {
                    toast.error('Không thể xóa bài viết');
                  }
                  setShowDeletePost(false);
                  setDeletingPostId(null);
                }
              }}
              className="flex-1 bg-[#EF4444] hover:bg-[#DC2626]"
            >
              Xóa
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Unsaved Changes Dialog */}
      <Dialog open={showUnsavedChanges} onOpenChange={setShowUnsavedChanges}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-500" />
              Bạn có thay đổi chưa lưu
            </DialogTitle>
            <DialogDescription>
              Rời đi sẽ mất nội dung bạn đã nhập. Bạn có chắc chắn muốn tiếp tục?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-between gap-2">
            <Button
              variant="outline"
              onClick={() => setShowUnsavedChanges(false)}
              className="flex-1"
            >
              Ở lại
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                setShowUnsavedChanges(false);
                setShowCreateThread(false);
                setShowReviewDialog(false);
                setHasUnsavedChanges(false);
              }}
              className="flex-1 bg-[#EF4444] hover:bg-[#DC2626]"
            >
              Rời đi
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Write Review Dialog */}
      <Dialog open={showReviewDialog} onOpenChange={(open: boolean) => {
        if (!open && hasUnsavedChanges) {
          setShowUnsavedChanges(true);
        } else {
          setShowReviewDialog(open);
          if (!open) {
            setEditingReview(null);
            setReviewRating(0);
          }
        }
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingReview ? 'Chỉnh sửa đánh giá' : 'Viết đánh giá'}
            </DialogTitle>
            <DialogDescription>
              {editingReview ? 'Cập nhật đánh giá của bạn về cuốn sách này' : 'Chia sẻ suy nghĩ của bạn về cuốn sách này'}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={async (e) => {
            e.preventDefault();
            try {
              if (editingReview) {
                // Optimistic update for edit
                if (bookReviewsData?.items) {
                  setBookReviewsData({
                    ...bookReviewsData,
                    items: bookReviewsData.items.map((r: any) =>
                      r.id === editingReview.id
                        ? { ...r, comment: newReviewContent, rating: newReviewRating }
                        : r
                    )
                  });
                }

                await updateReview(editingReview.id, {
                  comment: newReviewContent,
                  rating: newReviewRating
                });
                toast.success('Đã cập nhật đánh giá!');
              } else {
                if (!currentUser?.id) {
                  toast.error('Vui lòng đăng nhập để đánh giá');
                  return;
                }

                const newReview = await createReview({
                  bookId: selectedBook?.id as string,
                  userId: currentUser.id,
                  comment: newReviewContent,
                  rating: newReviewRating
                });

                // Optimistic update for add
                if (bookReviewsData?.items) {
                  setBookReviewsData({
                    ...bookReviewsData,
                    items: [newReview, ...bookReviewsData.items]
                  });
                }

                toast.success('Đã gửi đánh giá!');
              }

              // Still refetch to be safe
              refetchReviews();
              refetchBookReviews();
              if (selectedBook?.id) {
                const updatedBookDetails = await bookService.getById(selectedBook.id);
                setSelectedBook(prev => prev ? ({ ...prev, ...updatedBookDetails }) : null);
              }
              setShowReviewDialog(false);
              setHasUnsavedChanges(false);
              setNewReviewTitle('');
              setNewReviewContent('');
              setNewReviewRating(0);
              setEditingReview(null);
            } catch (error) {
              toast.error('Không thể gửi đánh giá');
            }
          }} className="space-y-4">
            <div>
              <Label>Đánh giá của bạn</Label>
              <div className="flex gap-2 mt-3 justify-center sm:justify-start">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    onClick={() => {
                      setNewReviewRating(star);
                      setHasUnsavedChanges(true);
                    }}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-10 h-10 sm:w-12 sm:h-12 transition-all ${
                        star <= (hoveredRating || newReviewRating)
                          ? 'fill-[#FBBF24] text-[#FBBF24]'
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              {newReviewRating > 0 && (
                <p className="text-sm text-gray-600 mt-2 text-center sm:text-left">
                  {newReviewRating === 1 ? 'Rất tệ' : 
                   newReviewRating === 2 ? 'Tệ' :
                   newReviewRating === 3 ? 'Tạm được' :
                   newReviewRating === 4 ? 'Hay' : 'Tuyệt vời!'}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="review-content">Nội dung</Label>
              <div className="space-y-2">
                <div className="flex gap-1 border-b border-gray-200 pb-2">
                  <button
                    type="button"
                    className="p-2 hover:bg-gray-100 rounded"
                    title="In đậm"
                  >
                    <Bold className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    className="p-2 hover:bg-gray-100 rounded"
                    title="In nghiêng"
                  >
                    <Italic className="w-4 h-4" />
                  </button>
                </div>
                <Textarea
                  id="review-content"
                  placeholder="Viết đánh giá chi tiết... (hỗ trợ in đậm, in nghiêng)"
                  rows={6}
                  value={newReviewContent}
                  onChange={(e) => {
                    setNewReviewContent(e.target.value);
                    setHasUnsavedChanges(true);
                  }}
                  className="min-h-[120px]"
                />
              </div>
            </div>

            <DialogFooter className="gap-2 sm:gap-0">
              <Button 
                type="button"
                variant="outline"
                onClick={() => {
                  if (hasUnsavedChanges) {
                    setShowUnsavedChanges(true);
                  } else {
                    setShowReviewDialog(false);
                    setNewReviewRating(0);
                    setNewReviewTitle('');
                    setNewReviewContent('');
                  }
                }}
                className="flex-1 sm:flex-none"
              >
                Hủy
              </Button>
              <Button 
                type="submit" 
                className="bg-[#512BD4] hover:bg-[#4024a8] flex-1 sm:flex-none" 
                disabled={newReviewRating === 0}
              >
                {editingReview ? 'Cập nhật' : 'Gửi đánh giá'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Comment Dialog */}
      <Dialog open={showEditComment} onOpenChange={setShowEditComment}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('editComment')}</DialogTitle>
            <DialogDescription className="sr-only">
              {t('editComment')}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleUpdateComment}>
            <div className="py-4">
              <Textarea
                value={editingComment?.content || ''}
                onChange={(e) => setEditingComment(prev => prev ? { ...prev, content: e.target.value } : null)}
                placeholder={t('commentPlaceholder')}
                rows={4}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setShowEditComment(false)}>
                {t('cancel')}
              </Button>
              <Button type="submit" className="bg-[#512BD4] hover:bg-[#4024a8]" disabled={updateCommentLoading}>
                {updateCommentLoading ? 'Updating...' : t('save')}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Comment Confirmation Dialog */}
      <Dialog open={showConfirmDeleteComment} onOpenChange={setShowConfirmDeleteComment}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('confirmDelete')}</DialogTitle>
            <DialogDescription>
              {t('deleteMessage')}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirmDeleteComment(false)}>
              {t('cancel')}
            </Button>
            <Button 
              variant="destructive" 
              onClick={confirmDeleteComment}
              disabled={deleteCommentLoading}
            >
              {deleteCommentLoading ? 'Deleting...' : t('delete')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Toaster />
    </div>
  );
}

export default App;
