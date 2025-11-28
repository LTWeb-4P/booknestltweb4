import { Avatar, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Book, MessageSquare, Users, Send, Star, Calendar, Eye, Pin, Settings, UserPen } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { useState } from 'react';

type UserProfileProps = {
  user: {
    userId: string;
    username: string;
    fullName: string;
    email: string;
    bio?: string;
    avatarUrl?: string;
    reviewsCount?: number;
    postsCount?: number;
    followersCount?: number;
    followingCount?: number;
  };
  isLoggedIn: boolean;
  isCurrentUser: boolean;
  language: 'en' | 'vi';
  userReviews: any[];
  userThreads: any[];
  books: any[];
  onBookClick: (book: any) => void;
  onThreadClick: (thread: any) => void;
};

export function UserProfile({
  user,
  isLoggedIn,
  isCurrentUser,
  language,
  userReviews,
  userThreads,
  books,
  onBookClick,
  onThreadClick
}: UserProfileProps) {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <Avatar className="w-24 h-24">
              <AvatarFallback className="text-2xl">{user.fullName[0]}</AvatarFallback>
            </Avatar>
            
            <div className="flex-1 text-center sm:text-left">
              <h2>{user.fullName}</h2>
              <p className="text-muted-foreground">@{user.username}</p>
              {user.bio && (
                <p className="text-sm mt-2 text-gray-600 dark:text-gray-400">{user.bio}</p>
              )}
              <div className="flex items-center gap-6 mt-3 text-sm justify-center sm:justify-start flex-wrap">
                <div className="flex items-center gap-1">
                  <Book className="w-4 h-4 text-muted-foreground" />
                  <span><strong>{user.reviewsCount}</strong> {language === 'vi' ? 'đánh giá' : 'reviews'}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageSquare className="w-4 h-4 text-muted-foreground" />
                  <span><strong>{user.postsCount}</strong> {language === 'vi' ? 'bài viết' : 'posts'}</span>
                </div>
                <div 
                  className="flex items-center gap-1 cursor-pointer hover:text-[#512BD4]"
                  onClick={() => toast.info(language === 'vi' ? 'Tính năng xem danh sách đang theo dõi' : 'View following list')}
                >
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span><strong>{user.followingCount}</strong> {language === 'vi' ? 'đang theo dõi' : 'following'}</span>
                </div>
                <div 
                  className="flex items-center gap-1 cursor-pointer hover:text-[#512BD4]"
                  onClick={() => toast.info(language === 'vi' ? 'Tính năng xem danh sách người theo dõi' : 'View followers list')}
                >
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span><strong>{user.followersCount}</strong> {language === 'vi' ? 'người theo dõi' : 'followers'}</span>
                </div>
              </div>
            </div>
            
            {isCurrentUser ? (
              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  onClick={() => {
                    setIsFollowing(!isFollowing);
                    if (!isFollowing) {
                      toast.success(language === 'vi' ? 'Đã theo dõi người dùng' : 'Following user');
                    } else {
                      toast.success(language === 'vi' ? 'Đã bỏ theo dõi' : 'Unfollowed user');
                    }
                  }}
                  variant={isFollowing ? "outline" : "default"}
                  className={isFollowing ? "gap-2" : "gap-2 bg-[#512BD4] hover:bg-[#4024a8]"}
                >
                  <Users className="w-4 h-4" />
                  {isFollowing
                    ? language === 'vi' ? 'Đang theo dõi' : 'Following'
                    : language === 'vi' ? 'Theo dõi' : 'Follow'
                  }
                </Button>
                <Button
                  onClick={() => toast.info(language === 'vi' ? 'Tính năng nhắn tin đang được phát triển' : 'Messaging feature coming soon')}
                  variant="outline"
                  className="gap-2"
                >
                  <Send className="w-4 h-4" />
                  {language === 'vi' ? 'Nhắn tin' : 'Message'}
                </Button>
              </div>
            ) : !isCurrentUser && isLoggedIn && (
              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  onClick={() => {
                    setIsFollowing(!isFollowing);
                    if (!isFollowing) {
                      toast.success(language === 'vi' ? 'Đã theo dõi người dùng' : 'Following user');
                    } else {
                      toast.success(language === 'vi' ? 'Đã bỏ theo dõi' : 'Unfollowed user');
                    }
                  }}
                  variant={isFollowing ? "outline" : "default"}
                  className={isFollowing ? "gap-2" : "gap-2 bg-[#512BD4] hover:bg-[#4024a8]"}
                >
                  <Users className="w-4 h-4" />
                  {isFollowing
                    ? language === 'vi' ? 'Đang theo dõi' : 'Following'
                    : language === 'vi' ? 'Theo dõi' : 'Follow'
                  }
                </Button>
                <Button
                  onClick={() => toast.info(language === 'vi' ? 'Tính năng nhắn tin đang được phát triển' : 'Messaging feature coming soon')}
                  variant="outline"
                  className="gap-2"
                >
                  <Send className="w-4 h-4" />
                  {language === 'vi' ? 'Nhắn tin' : 'Message'}
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="reviews">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="reviews">{language === 'vi' ? 'Đánh giá' : 'Reviews'} ({userReviews.length})</TabsTrigger>
          <TabsTrigger value="posts">{language === 'vi' ? 'Bài viết' : 'Posts'} ({userThreads.length})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="reviews" className="space-y-4">
          {userReviews.length > 0 ? (
            userReviews.map(review => {
              const book = mockBooks.find(b => b.id === review.bookId);
              if (!book) return null;
              return (
                <Card 
                  key={review.id}
                  className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => onBookClick(book)}
                >
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <img 
                        src={book.thumbnail} 
                        alt={book.title}
                        className="w-20 h-28 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h3 className="text-lg mb-2">{book.title}</h3>
                        <div className="flex gap-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">{review.content}</p>
                        <p className="text-xs text-muted-foreground mt-2">{review.date}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          ) : (
            <Card className="p-12 text-center">
              <Book className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <p className="text-muted-foreground">{language === 'vi' ? 'Chưa có đánh giá nào' : 'No reviews yet'}</p>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="posts" className="space-y-4">
          {userThreads.length > 0 ? (
            userThreads.map(thread => (
              <Card 
                key={thread.id}
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => onThreadClick(thread)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={
                          thread.tag === 'Spoiler' ? 'destructive' :
                          thread.tag === 'Gợi ý' ? 'default' : 'secondary'
                        }>
                          {thread.tag}
                        </Badge>
                        {thread.isPinned && (
                          <Badge variant="outline" className="gap-1">
                            <Pin className="w-3 h-3" />
                            {language === 'vi' ? 'Ghim' : 'Pinned'}
                          </Badge>
                        )}
                      </div>
                      <h3 className="text-lg mb-2">{thread.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{thread.content}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <p className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {thread.createdAt}
                        </p>
                        <p className="flex items-center gap-1">
                          <MessageSquare className="w-4 h-4" />
                          {thread.postsCount}
                        </p>
                        <p className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {thread.viewsCount}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="p-12 text-center">
              <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <p className="text-muted-foreground">{language === 'vi' ? 'Chưa có bài viết nào' : 'No posts yet'}</p>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}