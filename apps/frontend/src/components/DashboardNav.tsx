'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function DashboardNav() {
  const pathname = usePathname();
  
  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/clients', label: 'Clients', icon: '👥' },
    { href: '/onboarding', label: 'Onboarding', icon: '🔗' },
    { href: '/reports', label: 'Reports', icon: '📈' },
  ];

  return (
    <aside className="[grid-area:sidebar] bg-primary text-white p-4 flex flex-col gap-6">
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-full bg-accent" />
        <span className="font-semibold">CORPORATEWEBPRO</span>
      </div>
      
      <nav className="flex flex-col gap-2 text-sm">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`px-3 py-2 rounded hover:bg-white/10 transition-colors ${
              pathname === item.href ? 'bg-white/20' : ''
            }`}
          >
            <span className="mr-2">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}