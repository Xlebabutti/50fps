'use client';

import { BookOpen, CalendarDays, List } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';

import {
  useGetEventHeaderQuery,
  useRolesQuery
} from '@/graphql/generated/output';

import { HandbookSidebar } from './handbook-sidebar';
import { LogoRusal } from './logo';
import { NavMain } from './nav-main';
import { EventTypes } from '@/entities/event/ui/event-types';
import { RoleInfo } from '@/entities/scenarios/ui/access/role-info';
import { useRole } from '@/features/role/role-context';
import { RoleSelector } from '@/features/role/role-selector';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail
} from '@/shared/ui/sidebar';
import { Profile } from '@/widgets/app-header/ui/profile';

const dataNav = {
  user: {
    name: 'shadcn',
    email: 'm@example.com',
    avatar: '/avatars/shadcn.jpg'
  },
  navMain: [
    {
      title: 'Реестр',
      url: '/events',
      match: '/events',
      icon: List,
      color: 'main'
    },
    {
      title: 'График',
      url: '/timeline',
      match: '/timeline',
      icon: CalendarDays,
      color: 'main'
    },
    {
      title: 'Справочники',
      url: '/handbook/organizations',
      match: '/handbook',
      icon: BookOpen,
      color: 'main'
    }
  ]
};

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();

  const isEvents = pathname.startsWith('/events');
  const isHandbook = pathname.startsWith('/handbook');

  const eventSlug = isEvents ? pathname.split('/')[2] : undefined;

  const { data } = useGetEventHeaderQuery({
    variables: { uuid: eventSlug! },
    skip: !eventSlug
  });

  const types = data?.getEvent?.events || [];

  return (
    <Sidebar collapsible='icon' {...props} animated={false}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className='data-[slot=sidebar-menu-button]:p-1.5!'
            >
              <Link href='/events'>
                <LogoRusal className='size-6' />
                <span className='text-base font-semibold'>РУСАЛ_КНД</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={dataNav.navMain} />

        {isEvents && eventSlug && types.length > 0 && (
          <EventTypes types={types} eventSlug={eventSlug} />
        )}

        {isHandbook && <HandbookSidebar />}
      </SidebarContent>

      <SidebarFooter>
        <Profile />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
