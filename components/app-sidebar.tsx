"use client";

import * as React from "react";
import {
  AudioWaveform,
  Bot,
  Command,
  Frame,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
  User,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import { StatusSwitcher } from "@/components/status-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  status: [
    {
      name: "Online",
      logo: User,
      plan: "online..",
      color: "green-500",
    },
    {
      name: "Ausente",
      logo: AudioWaveform,
      plan: "ausente.",
      color: "amber-400",
    },
    {
      name: "Invisivel",
      logo: Command,
      plan: "Invisiel",
      color: "neutral-500",
    },
  ],
  navMain: [
    {
      title: "Playground",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "History",
          url: "#",
        },
        {
          title: "Starred",
          url: "#",
        },
        {
          title: "Settings",
          url: "#",
        },
      ],
    },
    {
      title: "Games",
      url: "#",
      icon: Bot,
      items: [
        {
          title: "Mobas",
          url: "#",
        },
        {
          title: "FPS",
          url: "#",
        },
        {
          title: "Card Games",
          url: "#",
        },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "General",
          url: "#",
        },
        {
          title: "Team",
          url: "#",
        },
        {
          title: "Billing",
          url: "#",
        },
        {
          title: "Limits",
          url: "#",
        },
      ],
    },
  ],
  projects: [
    {
      name: "My List",
      url: "#",
      icon: Map,
    },
    {
      name: "Upcomming Games",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Recent released",
      url: "#",
      icon: Frame,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <StatusSwitcher status={data.status} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
