'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Siren, Drill, MapPin } from 'lucide-react';

const links = [
  { href: '/chamados', label: 'Chamados', icon: Siren },
  { href: '/equipamentos', label: 'Equipamentos', icon: Drill },
  { href: '/locais', label: 'Locais', icon: MapPin },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="p-2">
      <SidebarMenu>
        {links.map((link) => (
          <SidebarMenuItem key={link.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith(link.href)}
              tooltip={link.label}
            >
              <Link href={link.href}>
                <link.icon />
                <span>{link.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </nav>
  );
}
