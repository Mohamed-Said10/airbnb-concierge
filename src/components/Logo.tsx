import Image from 'next/image';

interface LogoProps {
  className?: string;
  textClassName?: string;
}

// Brand mark (public/logo-mark.png) is the same artwork as the favicon
// (src/app/icon.png); the wordmark stays live text so it renders crisply.
const Logo = ({ className = '', textClassName = 'text-2xl' }: LogoProps) => (
  <span className={`inline-flex items-center gap-2 ${className}`}>
    <Image src="/logo-mark.png" alt="" width={34} height={34} className="h-[34px] w-[34px] shrink-0" priority />
    <span className={`font-bold text-primary-600 ${textClassName}`}>KoziBnB</span>
  </span>
);

export default Logo;
