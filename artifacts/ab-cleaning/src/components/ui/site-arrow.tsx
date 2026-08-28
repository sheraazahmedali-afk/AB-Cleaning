import arrowAsset from '@assets/Union_1787920205028.svg';

type SiteArrowProps = {
  direction?: 'left' | 'right';
  color?: 'dark' | 'light';
  className?: string;
};

export function SiteArrow({ direction = 'right', color = 'dark', className = '' }: SiteArrowProps) {
  return (
    <img
      src={arrowAsset}
      alt=""
      aria-hidden="true"
      className={`h-auto w-[27px] shrink-0 ${direction === 'left' ? 'rotate-180' : ''} ${
        color === 'light' ? 'brightness-0 invert' : ''
      } ${className}`}
    />
  );
}