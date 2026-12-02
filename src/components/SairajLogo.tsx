import React from 'react';

interface SairajLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const SairajLogo: React.FC<SairajLogoProps> = ({
  variant = 'light',
  className = 'h-11 w-auto',
}) => {
  const src =
    variant === 'dark'
      ? '/assets/logo/sairaj-logo-dark.svg'
      : '/assets/logo/sairaj-logo-light.svg';

  return (
    <img
      src={src}
      alt="Sairaj Enterprises — Building a Legacy"
      className={className}
    />
  );
};
