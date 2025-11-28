import logoImage from 'figma:asset/6a620b9a9c6cfd5fbd7c942e05958d7ca7eea936.png';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
  appName?: string;
}

export function Logo({ size = 'medium', showText = true, appName = 'Booknest' }: LogoProps) {
  const sizeClasses = {
    small: 'w-6 h-6',
    medium: 'w-8 h-8',
    large: 'w-12 h-12'
  };

  const textSizeClasses = {
    small: 'text-base',
    medium: 'text-xl',
    large: 'text-2xl'
  };

  return (
    <div className="flex items-center gap-2">
      {/* Logo Image */}
      <img 
        src={logoImage} 
        alt={appName}
        className={`${sizeClasses[size]} rounded-lg object-cover`}
      />

      {/* Text Logo */}
      {showText && (
        <span className={`${textSizeClasses[size]} font-bold bg-gradient-to-r from-[#512BD4] to-[#7C3AED] bg-clip-text text-transparent`}>
          {appName}
        </span>
      )}
    </div>
  );
}