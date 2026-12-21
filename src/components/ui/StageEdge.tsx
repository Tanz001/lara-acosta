import React from 'react';

interface StageEdgeProps {
  topColor: string;
  bottomColor: string;
  variant?: 'arch-up' | 'arch-down';
}

/**
 * Large 48px rounded stage transition between light and dark sections.
 */
export const StageEdge: React.FC<StageEdgeProps> = ({
  topColor,
  bottomColor,
  variant = 'arch-up',
}) => {
  return (
    <div
      className="relative w-full overflow-hidden leading-none"
      style={{ backgroundColor: variant === 'arch-up' ? topColor : bottomColor }}
      aria-hidden="true"
    >
      <div
        className="h-10 w-full sm:h-12"
        style={{
          backgroundColor: variant === 'arch-up' ? bottomColor : topColor,
          borderTopLeftRadius: variant === 'arch-up' ? '48px' : '0px',
          borderTopRightRadius: variant === 'arch-up' ? '48px' : '0px',
          borderBottomLeftRadius: variant === 'arch-down' ? '48px' : '0px',
          borderBottomRightRadius: variant === 'arch-down' ? '48px' : '0px',
        }}
      />
    </div>
  );
};
