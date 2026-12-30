import { useReveal } from '../hooks/useReveal';

export function Reveal({ children, className = '', delay = 0, as: Component = 'div' }) {
  const { ref, isVisible } = useReveal();

  return (
    <Component
      ref={ref}
      style={{ transitionDelay: delay ? `${delay}ms` : undefined }}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </Component>
  );
}
