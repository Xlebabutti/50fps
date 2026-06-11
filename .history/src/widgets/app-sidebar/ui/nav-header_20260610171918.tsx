'use client';

import { Building2, MapPin, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from '@/shared/ui/sidebar';

export function HandbookSidebar() {
  const pathname = usePathname();

  return (
    <SidebarGroup>
      <SidebarGroupLabel className='text-muted-foreground/70 px-3 text-xs tracking-wider uppercase'>
        Справочники
      </SidebarGroupLabel>

      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname === '/handbook/organizations'}
            color='sub'
            tooltip='Организации'
          >
            <Link
              href='/handbook/organizations'
              className='flex items-center gap-2'
            >
              <Building2 size={16} />
              <span>Организации</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>

        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname === '/handbook/venues'}
            color='sub'
            tooltip='Места проведения'
          >
            <Link href='/handbook/venues' className='flex items-center gap-2'>
              <MapPin size={16} />
              <span>Места проведения</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>

        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname === '/handbook/roles'}
            color='sub'
            tooltip='Роли'
          >
            <Link href='/handbook/roles' className='flex items-center gap-2'>
              <ShieldCheck size={16} />
              <span>Роли</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
}
