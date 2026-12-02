// components/branch-switcher.tsx
"use client";

import Link from "next/link";
import { Check, ChevronsUpDown, Store } from "lucide-react";

import { useAuth } from "@/components/auth-provider";
import { useBranch } from "@/components/branch-provider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

/** Shows the active branch and lets the person switch. Place it in the dashboard navbar. */
export function BranchSwitcher() {
  const { user } = useAuth();
  const { branches, activeBranch, switchBranch } = useBranch();

  if (!activeBranch) return null;

  // One branch and nothing to manage: just show its name, no menu.
  if (branches.length < 2 && !user?.hasFounderAccess) {
    return (
      <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <Store className="h-4 w-4" />
        {activeBranch.name}
      </span>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-sm outline-none hover:bg-accent">
        <Store className="h-4 w-4" />
        <span className="max-w-[10rem] truncate">{activeBranch.name}</span>
        <ChevronsUpDown className="h-3.5 w-3.5 opacity-60" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Switch branch</DropdownMenuLabel>
          {branches.map((b) => (
            <DropdownMenuItem key={b.id} onClick={() => switchBranch(b.id)}>
              <span className="flex-1 truncate">
                {b.name}
                {b.isPrimary && (
                  <span className="ml-1 text-xs text-muted-foreground">(primary)</span>
                )}
              </span>
              {b.id === activeBranch.id && <Check className="h-4 w-4" />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        {user?.hasFounderAccess && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem render={<Link href="/dashboard/settings/branches" />}>
              Manage branches
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}