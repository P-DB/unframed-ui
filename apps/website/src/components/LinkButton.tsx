import type { ButtonSize, ButtonVariant } from '@unframed/core';
import { UfButton } from '@unframed/react';
import type { ReactNode } from 'react';
import { useHref, useNavigate } from 'react-router';

/**
 * A <uf-button> that links to a page of this site: a real link (new tab, copy
 * link), with the site's base path in its href, but in-app navigation on a plain
 * click. `current` marks the page you're on, for assistive tech (aria-current).
 */
export function LinkButton({
  to,
  variant,
  size,
  className,
  current,
  children,
}: {
  to: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  current?: boolean;
  children: ReactNode;
}) {
  const href = useHref(to);
  const navigate = useNavigate();
  return (
    <UfButton
      variant={variant}
      size={size}
      className={className}
      href={href}
      aria-current={current ? 'page' : undefined}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        navigate(to);
      }}
    >
      {children}
    </UfButton>
  );
}
