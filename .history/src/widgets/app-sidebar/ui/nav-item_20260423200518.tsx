'use client';

import { type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from '@/shared/ui/sidebar';

type NavItem = {
  title: string;
  url: string;
  match?: string;
  icon?: LucideIcon;
  color: 'main' | 'sub' | 'default';
};

function isRouteActive(pathname: string, item: NavItem) {
  const base = item.match || item.url;

  const cleanPath = pathname.replace(/\/+$/, '');
  const cleanBase = base.replace(/\/+$/, '');

  if (cleanPath === cleanBase) return true;

  return cleanPath.startsWith(cleanBase + '/');
}

export function NavMain({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <SidebarGroup>
      <SidebarGroupLabel className='text-muted-foreground/70 px-3 text-xs tracking-wider uppercase'>
        Меню
      </SidebarGroupLabel>

      <SidebarGroupContent className='flex flex-col gap-2'>
        <SidebarMenu>
          {items.map(item => {
            const isActive = isRouteActive(pathname, item);

            return (
              <SidebarMenuItem key={item.url}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive}
                  tooltip={item.title}
                  color={item.color}
                >
                  <Link href={item.url}>
                    {item.icon && <item.icon className='size-4' />}
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
