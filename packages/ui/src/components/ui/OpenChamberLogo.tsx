import React, { useMemo } from 'react';
import { useReducedMotion } from 'motion/react';
import { useOptionalThemeSystem } from '@/contexts/useThemeSystem';
import { useI18n } from '@/lib/i18n';
import { useWaitingPhase } from '@/hooks/useDurationTicker';

const MARK = new URL('./salifou-mark-mask.png', import.meta.url).href;

const PULSE = [0.55, 0.8, 1];

interface OpenChamberLogoProps {
  className?: string;
  width?: number;
  height?: number;
  isAnimated?: boolean;
  variant?: 'default' | 'splash';
}

export const OpenChamberLogo: React.FC<OpenChamberLogoProps> = ({
  className = '',
  width = 70,
  height = 70,
  isAnimated = false,
  variant = 'default',
}) => {
  const { t } = useI18n();
  const themeContext = useOptionalThemeSystem();
  const reducedMotion = useReducedMotion();
  const animated = isAnimated && !reducedMotion;
  const phase = useWaitingPhase(animated, PULSE.length);

  const color = useMemo(() => {
    if (variant === 'splash') {
      return 'var(--splash-stroke, var(--surface-foreground))';
    }
    if (themeContext) {
      return themeContext.currentTheme.colors.surface.foreground;
    }
    if (typeof window !== 'undefined') {
      const fromVars = getComputedStyle(document.documentElement).getPropertyValue('--splash-stroke').trim();
      if (fromVars) {
        return fromVars;
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'white' : 'black';
    }
    return 'white';
  }, [themeContext, variant]);

  return (
    <div
      role="img"
      aria-label={t('openChamberLogo.aria.logo')}
      className={className}
      style={{
        display: 'inline-block',
        width,
        height,
        backgroundColor: color,
        opacity: animated ? PULSE[phase] : 1,
        maskImage: `url("${MARK}")`,
        WebkitMaskImage: `url("${MARK}")`,
        maskSize: 'contain',
        maskRepeat: 'no-repeat',
        maskPosition: 'center',
      }}
    />
  );
};