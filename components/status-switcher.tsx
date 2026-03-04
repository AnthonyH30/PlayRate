"use client";

import * as React from "react";
import { ChevronsUpDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

export function StatusSwitcher({
  status,
}: {
  status: {
    name: string;
    logo: React.ElementType;
    plan: string;
    color: string;
  }[];
}) {
  const { isMobile } = useSidebar();
  const [activeStatus, setActiveStatus] = React.useState(status[0]);

  if (!activeStatus) {
    return null;
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div
                className={`flex aspect-square size-8 items-center justify-center rounded-lg bg-${activeStatus.color} text-sidebar-primary-foreground`}
              >
                <activeStatus.logo className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">
                  {activeStatus.name}
                </span>
                <span className="truncate text-xs">{activeStatus.plan}</span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <DropdownMenuLabel className="text-xs text-muted-foreground">
              Status
            </DropdownMenuLabel>
            {status.map((status, index) => (
              <DropdownMenuItem
                key={status.name}
                onClick={() => setActiveStatus(status)}
                className="gap-2 p-2"
              >
                <div
                  className={`flex size-6 items-center justify-center rounded-md border bg-${status.color}`}
                >
                  <status.logo className="size-3.5 shrink-0" color="#ffffff" />
                </div>
                {status.name}
                <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
