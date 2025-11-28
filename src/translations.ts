export type Language = 'vi' | 'en';

export const translations = {
  vi: {
    // Navigation
    home: 'Trang chủ',
    search: 'Tìm kiếm',
    favorites: 'Yêu thích',
    forum: 'Diễn đàn',
    profile: 'Cá nhân',
    
    // Header
    appName: 'Booknest',
    login: 'Đăng nhập',
    register: 'Đăng ký',
    logout: 'Đăng xuất',
    
    // Hero
    heroTitle: 'Khám phá và đánh giá sách cùng cộng đồng',
    heroSubtitle: 'Tìm kiếm, đọc review và chia sẻ cảm nhận về những cuốn sách bạn yêu thích',
    exploreBooks: 'Khám phá ngay',
    
    // Book Section
    featuredBooks: 'Sách nổi bật',
    searchPlaceholder: 'Tìm kiếm sách...',
    sortBy: 'Sắp xếp',
    sortPopular: 'Phổ biến nhất',
    sortNewest: 'Mới nhất',
    sortAlphabet: 'A → Z',
    foundResults: 'Tìm thấy {count} kết quả cho "{query}"',
    allBooks: 'Tất cả sách ({count})',
    viewDetail: 'Xem chi tiết',
    users: 'người dùng',
    filterBy: 'Lọc theo',
    allGenres: 'Tất cả thể loại',
    allAuthors: 'Tất cả tác giả',
    sortByRating: 'Sắp xếp theo đánh giá',
    filterByGenre: 'Lọc theo thể loại',
    filterByAuthor: 'Lọc theo tác giả',
    highestRating: 'Đánh giá cao nhất',
    lowestRating: 'Đánh giá thấp nhất',
    
    // Book Detail
    back: 'Quay lại',
    aboutBook: 'Về cuốn sách',
    addToFavorites: 'Thêm vào yêu thích',
    removeFromFavorites: 'Bỏ yêu thích',
    favorited: 'Đã yêu thích',
    writeReview: 'Viết đánh giá',
    googleRating: 'Google Books',
    communityRating: 'Cộng đồng',
    ratings: 'Đánh giá',
    rating: '{count} đánh giá',
    googleRatings: 'đánh giá Google',
    communityRatings: 'đánh giá cộng đồng',
    author: 'Tác giả',
    description: 'Mô tả',
    publisher: 'Nhà xuất bản',
    year: 'Năm xuất bản',
    genre: 'Thể loại',
    categories: 'Thể loại',
    isbn: 'ISBN',
    price: 'Giá',
    publishedDate: 'Ngày xuất bản',
    buyNow: 'Mua ngay',
    readBook: 'Đọc sách',
    reviews: 'Đánh giá từ cộng đồng',
    noReviews: 'Chưa có đánh giá nào',
    helpful: 'Hữu ích',
    
    // Review Form
    reviewTitle: 'Viết đánh giá',
    reviewTitlePlaceholder: 'Tiêu đề đánh giá',
    reviewContentPlaceholder: 'Nội dung đánh giá của bạn...',
    yourRating: 'Đánh giá của bạn',
    submit: 'Gửi đánh giá',
    cancel: 'Hủy',
    reviewSubmitSuccess: 'Đã gửi đánh giá thành công!',
    reviewUpdateSuccess: 'Đánh giá đã được cập nhật!',
    loginToReview: 'Vui lòng đăng nhập để viết đánh giá',
    
    // Favorites
    myFavorites: 'Sách yêu thích',
    noFavorites: 'Chưa có sách nào trong danh sách yêu thích',
    addedToFavorites: 'Sách đã được thêm vào yêu thích',
    removedFromFavorites: 'Đã xóa khỏi danh sách yêu thích',
    loginToAddFavorites: 'Vui lòng đăng nhập để thêm vào yêu thích',
    
    // Forum
    forumTitle: 'Diễn đàn thảo luận',
    createThread: 'Tạo chủ đề mới',
    loginToCreateThread: 'Vui lòng đăng nhập để tạo chủ đề',
    threadTitle: 'Tiêu đề chủ đề',
    threadContent: 'Nội dung',
    selectTag: 'Chọn tag',
    createThreadSuccess: 'Đã tạo chủ đề thành công!',
    posts: 'bài viết',
    views: 'lượt xem',
    
    // Forum Tags
    tagDiscussion: 'Thảo luận',
    tagSuggestion: 'Gợi ý',
    tagSpoiler: 'Spoiler',
    
    // Forum Thread
    backToForum: 'Quay lại diễn đàn',
    comments: 'Bình luận',
    reply: 'Trả lời',
    loginToReply: 'Vui lòng đăng nhập để trả lời',
    commentPlaceholder: 'Viết bình luận...',
    submitComment: 'Gửi bình luận',
    loginToComment: 'Đăng nhập để tham gia thảo luận',
    loginToPin: 'Vui lòng đăng nhập để ghim bài viết',
    loginToSave: 'Vui lòng đăng nhập để lưu bài viết',
    editComment: 'Chỉnh sửa bình luận',
    deleteComment: 'Xóa bình luận',
    edit: 'Sửa',
    delete: 'Xóa',
    confirmDelete: 'Xác nhận xóa',
    deleteMessage: 'Bạn có chắc chắn muốn xóa bình luận này?',
    deleteSuccess: 'Đã xóa bình luận thành công!',
    deleteReviewSuccess: 'Đã xóa đánh giá',
    save: 'Lưu',
    upvote: 'Upvote',
    downvote: 'Downvote',
    votes: 'lượt bình chọn',
    
    // Profile
    myProfile: 'Trang cá nhân',
    editProfile: 'Chỉnh sửa hồ sơ',
    fullName: 'Họ và tên',
    email: 'Email',
    bio: 'Giới thiệu',
    saveProfile: 'Lưu thay đổi',
    myReviews: 'Đánh giá của tôi',
    myFavoriteBooks: 'Sách yêu thích',
    myPosts: 'Thảo luận',
    noReviewsYet: 'Chưa có đánh giá nào',
    noPostsYet: 'Chưa có bài viết nào',
    viewThread: 'Xem chủ đề',
    confirmDeleteTitle: 'Xóa đánh giá?',
    confirmDeleteDescription: 'Hành động này không thể hoàn tác. Đánh giá của bạn sẽ bị xóa vĩnh viễn.',
    phoneNumber: 'Số điện thoại',
    birthDate: 'Ngày sinh',
    gender: 'Giới tính',
    male: 'Nam',
    female: 'Nữ',
    other: 'Khác',
    selectGender: 'Chọn giới tính',
    username: 'Tên người dùng',
    changeAvatar: 'Đổi ảnh đại diện',
    profileUpdateSuccess: 'Cập nhật hồ sơ thành công!',
    accountInfo: 'Thông tin tài khoản',
    personalInfo: 'Thông tin cá nhân',
    
    // Auth
    loginTitle: 'Đăng nhập',
    registerTitle: 'Đăng ký',
    password: 'Mật khẩu',
    confirmPassword: 'Xác nhận mật khẩu',
    alreadyHaveAccount: 'Đã có tài khoản?',
    noAccount: 'Chưa có tài khoản?',
    loginHere: 'Đăng nhập',
    registerHere: 'Đăng ký',
    loginSuccess: 'Đăng nhập thành công!',
    registerSuccess: 'Đăng ký thành công!',
    passwordMismatch: 'Mật khẩu xác nhận không khớp',
    passwordTooWeak: 'Mật khẩu quá yếu. Vui lòng sử dụng mật khẩu mạnh hơn',
    
    // Settings
    darkMode: 'Chế độ tối',
    language: 'Ngôn ngữ',
    logoutSuccess: 'Đã đăng xuất',
    
    // User info (mock data)
    mockUserName: 'Nguyễn Văn A',
    mockUserEmail: 'nguyenvana@email.com',
  },
  en: {
    // Navigation
    home: 'Home',
    search: 'Search',
    favorites: 'Favorites',
    forum: 'Forum',
    profile: 'Profile',
    
    // Header
    appName: 'Booknest',
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    
    // Hero
    heroTitle: 'Discover and Review Books with the Community',
    heroSubtitle: 'Search, read reviews and share your thoughts about your favorite books',
    exploreBooks: 'Explore Now',
    
    // Book Section
    featuredBooks: 'Featured Books',
    searchPlaceholder: 'Search for books...',
    sortBy: 'Sort',
    sortPopular: 'Most Popular',
    sortNewest: 'Newest',
    sortAlphabet: 'A → Z',
    foundResults: 'Found {count} results for "{query}"',
    allBooks: 'All Books ({count})',
    viewDetail: 'View Details',
    users: 'users',
    filterBy: 'Filter by',
    allGenres: 'All Genres',
    allAuthors: 'All Authors',
    sortByRating: 'Sort by Rating',
    filterByGenre: 'Filter by Genre',
    filterByAuthor: 'Filter by Author',
    highestRating: 'Highest Rating',
    lowestRating: 'Lowest Rating',
    
    // Book Detail
    back: 'Back',
    aboutBook: 'About the Book',
    addToFavorites: 'Add to Favorites',
    removeFromFavorites: 'Remove from Favorites',
    favorited: 'Favorited',
    writeReview: 'Write Review',
    googleRating: 'Google Books',
    communityRating: 'Community',
    ratings: 'Ratings',
    rating: '{count} rating',
    googleRatings: 'Google ratings',
    communityRatings: 'community ratings',
    author: 'Author',
    description: 'Description',
    publisher: 'Publisher',
    year: 'Year',
    genre: 'Genre',
    categories: 'Categories',
    isbn: 'ISBN',
    price: 'Price',
    publishedDate: 'Published Date',
    buyNow: 'Buy Now',
    readBook: 'Read Book',
    reviews: 'Community Reviews',
    noReviews: 'No reviews yet',
    helpful: 'Helpful',
    
    // Review Form
    reviewTitle: 'Write Review',
    reviewTitlePlaceholder: 'Review title',
    reviewContentPlaceholder: 'Your review content...',
    yourRating: 'Your Rating',
    submit: 'Submit Review',
    cancel: 'Cancel',
    reviewSubmitSuccess: 'Review submitted successfully!',
    reviewUpdateSuccess: 'Review updated successfully!',
    loginToReview: 'Please login to write a review',
    
    // Favorites
    myFavorites: 'My Favorites',
    noFavorites: 'No favorites yet',
    addedToFavorites: 'Added to favorites',
    removedFromFavorites: 'Removed from favorites',
    loginToAddFavorites: 'Please login to add to favorites',
    
    // Forum
    forumTitle: 'Discussion Forum',
    createThread: 'Create New Thread',
    loginToCreateThread: 'Please login to create a thread',
    threadTitle: 'Thread Title',
    threadContent: 'Content',
    selectTag: 'Select Tag',
    createThreadSuccess: 'Thread created successfully!',
    posts: 'posts',
    views: 'views',
    
    // Forum Tags
    tagDiscussion: 'Discussion',
    tagSuggestion: 'Suggestion',
    tagSpoiler: 'Spoiler',
    
    // Forum Thread
    backToForum: 'Back to Forum',
    comments: 'Comments',
    reply: 'Reply',
    loginToReply: 'Please login to reply',
    commentPlaceholder: 'Write a comment...',
    submitComment: 'Submit Comment',
    loginToComment: 'Login to join the discussion',
    loginToPin: 'Please login to pin threads',
    loginToSave: 'Please login to save threads',
    editComment: 'Edit Comment',
    deleteComment: 'Delete Comment',
    edit: 'Edit',
    delete: 'Delete',
    confirmDelete: 'Confirm Delete',
    deleteMessage: 'Are you sure you want to delete this comment?',
    deleteSuccess: 'Comment deleted successfully!',
    deleteReviewSuccess: 'Review deleted successfully',
    save: 'Save',
    upvote: 'Upvote',
    downvote: 'Downvote',
    votes: 'votes',
    
    // Profile
    myProfile: 'My Profile',
    editProfile: 'Edit Profile',
    fullName: 'Full Name',
    email: 'Email',
    bio: 'Bio',
    saveProfile: 'Save Changes',
    myReviews: 'My Reviews',
    myFavoriteBooks: 'Favorite Books',
    myPosts: 'Discussions',
    noReviewsYet: 'No reviews yet',
    noPostsYet: 'No posts yet',
    viewThread: 'View Thread',
    confirmDeleteTitle: 'Delete Review?',
    confirmDeleteDescription: 'This action cannot be undone. Your review will be permanently deleted.',
    phoneNumber: 'Phone Number',
    birthDate: 'Birth Date',
    gender: 'Gender',
    male: 'Male',
    female: 'Female',
    other: 'Other',
    selectGender: 'Select Gender',
    username: 'Username',
    changeAvatar: 'Change Avatar',
    profileUpdateSuccess: 'Profile updated successfully!',
    accountInfo: 'Account Information',
    personalInfo: 'Personal Information',
    
    // Auth
    loginTitle: 'Login',
    registerTitle: 'Register',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    alreadyHaveAccount: 'Already have an account?',
    noAccount: "Don't have an account?",
    loginHere: 'Login',
    registerHere: 'Register',
    loginSuccess: 'Login successful!',
    registerSuccess: 'Registration successful!',
    passwordMismatch: 'Passwords do not match',
    passwordTooWeak: 'Password too weak. Please use a stronger password',
    
    // Settings
    darkMode: 'Dark Mode',
    language: 'Language',
    logoutSuccess: 'Logged out successfully',
    
    // User info (mock data)
    mockUserName: 'John Doe',
    mockUserEmail: 'john@email.com',
  }
};

export const getTranslation = (key: string, lang: Language, replacements?: Record<string, string | number>): string => {
  let text = translations[lang][key as keyof typeof translations['vi']] || key;
  
  if (replacements) {
    Object.keys(replacements).forEach(key => {
      text = text.replace(`{${key}}`, String(replacements[key]));
    });
  }
  
  return text;
};