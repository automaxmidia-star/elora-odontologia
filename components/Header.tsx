'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const links = [
  { href: '/', label: 'Início' },
  { href: '/sobre', label: 'A ÉLORA' },
  { href: '/especialidades', label: 'Especialidades' },
  { href: '/faq', label: 'Dúvidas' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const firstLink = navRef.current?.querySelector<HTMLElement>('a');
    firstLink?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
        toggleRef.current?.focus();
      }
      if (event.key !== 'Tab' || !navRef.current) return;
      const items = Array.from(navRef.current.querySelectorAll<HTMLElement>('a'));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      // Evita manter o bloqueio de rolagem/menu aberto ao migrar para desktop.
      if (window.innerWidth > 900) close();
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!navRef.current?.contains(target) && !toggleRef.current?.contains(target)) close();
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  useEffect(() => { close(); }, [pathname]);

  return (
    <header id="topo" className="site-header">
      <div className="header-inner wrap">
        <Link href="/" className="wordmark" aria-label="ÉLORA Odontologia — início" onClick={close}>
          <span className="wordmark-main">ÉLORA</span><span className="wordmark-sub">ODONTOLOGIA</span>
        </Link>
        <button ref={toggleRef} className={`menu-toggle ${open ? 'menu-is-open' : ''}`} type="button" aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen((value) => !value)}>
          <i /><i />
        </button>
        <nav ref={navRef} id="main-nav" className={`main-nav ${open ? 'nav-open' : ''}`} aria-label="Navegação principal">
          {links.map((link) => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? 'page' : undefined} onClick={close}>{link.label}</Link>)}
          <Link href="/contato" className="nav-cta" aria-current={pathname === '/contato' ? 'page' : undefined} onClick={close}>Fale conosco <span>↗</span></Link>
        </nav>
      </div>
    </header>
  );
}
