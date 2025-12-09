import { cn } from '@/lib/utils';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  className?: string;
}

const LoadingSpinner = ({ size = 'md', text = 'Loading...', className }: LoadingSpinnerProps) => {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-28 h-28',
  };

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  return (
    <div className={cn('flex flex-col items-center justify-center gap-4', className)}>
      <div className="relative">
        {/* Outer rotating ring */}
        <div
          className={cn(
            sizeClasses[size],
            'absolute inset-0 rounded-full border-4 border-primary/20'
          )}
        />
        <div
          className={cn(
            sizeClasses[size],
            'absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin'
          )}
        />
        
        {/* Inner pulsing logo */}
        <div
          className={cn(
            sizeClasses[size],
            'relative flex items-center justify-center'
          )}
        >
          <img
            src="/favicon.png"
            alt="Super Mall"
            className={cn(
              'rounded-lg animate-pulse',
              size === 'sm' && 'w-6 h-6',
              size === 'md' && 'w-10 h-10',
              size === 'lg' && 'w-14 h-14'
            )}
          />
        </div>
      </div>
      
      {text && (
        <p className={cn('text-muted-foreground font-medium animate-pulse', textSizeClasses[size])}>
          {text}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;
