import React from 'react';

interface PremiumCardProps {
  children: React.ReactNode;
  className?: string;
}

export const PremiumCard = React.memo(({ children, className = "" }: PremiumCardProps) => (
  <div className={`glass rounded-2xl overflow-hidden ${className}`}>
    {children}
  </div>
));
