import * as React from 'react';
import { Switch as BaseSwitch } from '@base-ui/react/switch';

import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';
import './control-states.css';

type SwitchProps = React.ComponentPropsWithoutRef<typeof BaseSwitch.Root> & {
  loading?: boolean;
  size?: 'default' | 'sm';
};

const Switch = React.forwardRef<
  HTMLButtonElement,
  SwitchProps
>(({ className, loading = false, size = 'default', ...props }, ref) => (
  <BaseSwitch.Root
    className={cn(
      'oc-control-choice oc-control-ink oc-control-focus oc-control-focus-outside oc-control-touch peer relative inline-flex h-4 w-7 shrink-0 cursor-pointer items-center rounded-full p-0.5 shadow-none transition-colors duration-150 motion-reduce:transition-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[checked]:bg-[var(--primary-base,var(--primary))] data-[unchecked]:bg-[color-mix(in_srgb,var(--foreground)_16%,transparent)] data-[unchecked]:not-data-[disabled]:hover:bg-[color-mix(in_srgb,var(--foreground)_22%,transparent)]',
      size === 'default' && 'pointer-coarse:h-5 pointer-coarse:w-9',
      className
    )}
    {...props}
    aria-busy={loading || undefined}
    ref={ref}
  >
    <BaseSwitch.Thumb
      className={cn(
        'oc-control-knob pointer-events-none flex size-3 items-center justify-center rounded-full bg-[linear-gradient(180deg,#ffffff,#f4f8fd)] text-[#0b1220] shadow-[0_2px_6px_rgba(10,40,90,0.28)] transition-transform duration-150 motion-reduce:transition-none data-[checked]:translate-x-3 rtl:data-[checked]:-translate-x-3',
        size === 'default' && 'pointer-coarse:size-4 pointer-coarse:data-[checked]:translate-x-4 pointer-coarse:rtl:data-[checked]:-translate-x-4',
      )}
    >
      {loading ? <Spinner className="size-3" /> : null}
    </BaseSwitch.Thumb>
  </BaseSwitch.Root>
));
Switch.displayName = 'Switch';

export { Switch };
