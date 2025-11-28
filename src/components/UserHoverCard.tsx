import { HoverCard, HoverCardContent, HoverCardTrigger } from './ui/hover-card';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import { Users, Send, Book, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

type UserHoverCardProps = {
  userId: string;
  username: string;
  fullName: string;
  bio?: string;
  reviewCount: number;
  commentCount: number;
  followersCount: number;
  children: React.ReactNode;
  isLoggedIn: boolean;
  isCurrentUser: boolean;
  language: 'en' | 'vi';
  onViewProfile: () => void;
};

export function UserHoverCard({
  userId,
  username,
  fullName,
  bio,
  reviewCount,
  commentCount,
  followersCount,
  children,
  isLoggedIn,
  isCurrentUser,
  language,
  onViewProfile
}: UserHoverCardProps) {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <HoverCard openDelay={300}>
      <HoverCardTrigger asChild>
        {children}
      </HoverCardTrigger>
      <HoverCardContent className="w-80" align="start">
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <Avatar className="w-12 h-12">
              <AvatarFallback>{fullName[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p 
                className="font-semibold cursor-pointer hover:underline"
                onClick={onViewProfile}
              >
                {fullName}
              </p>
              <p className="text-sm text-muted-foreground">@{username}</p>
            </div>
          </div>
          
          {bio && (
            <p className="text-sm text-muted-foreground line-clamp-2">{bio}</p>
          )}
          
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Book className="w-4 h-4 text-muted-foreground" />
              <span><strong>{reviewCount}</strong> {language === 'vi' ? 'đánh giá' : 'reviews'}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageSquare className="w-4 h-4 text-muted-foreground" />
              <span><strong>{commentCount}</strong> {language === 'vi' ? 'bài viết' : 'posts'}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <div>
              <strong>{followersCount}</strong> {language === 'vi' ? 'người theo dõi' : 'followers'}
            </div>
          </div>
          
          {!isCurrentUser && isLoggedIn && (
            <div className="flex gap-2 pt-2">
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFollowing(!isFollowing);
                  if (!isFollowing) {
                    toast.success(language === 'vi' ? 'Đã theo dõi người dùng' : 'Following user');
                  } else {
                    toast.success(language === 'vi' ? 'Đã bỏ theo dõi' : 'Unfollowed user');
                  }
                }}
                size="sm"
                variant={isFollowing ? "outline" : "default"}
                className={isFollowing ? "flex-1 gap-1" : "flex-1 gap-1 bg-[#512BD4] hover:bg-[#4024a8]"}
              >
                <Users className="w-4 h-4" />
                {isFollowing
                  ? language === 'vi' ? 'Đang theo dõi' : 'Following'
                  : language === 'vi' ? 'Theo dõi' : 'Follow'
                }
              </Button>
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  toast.info(language === 'vi' ? 'Tính năng nhắn tin đang được phát triển' : 'Messaging feature coming soon');
                }}
                size="sm"
                variant="outline"
                className="flex-1 gap-1"
              >
                <Send className="w-4 h-4" />
                {language === 'vi' ? 'Nhắn tin' : 'Message'}
              </Button>
            </div>
          )}
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
