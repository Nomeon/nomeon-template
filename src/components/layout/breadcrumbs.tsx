"use client";

import Link from "next/link";
import React from "react";

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type BreadcrumbEntry = {
  href: string;
  label: string;
  isCurrent: boolean;
};

const MAX_VISIBLE_ITEMS = 3;

export function Breadcrumbs({ routes = [] }: { routes?: string[] }) {
  const entries: BreadcrumbEntry[] = routes.map((route, i) => {
    const href = `/${routes.slice(0, i + 1).join("/")}`;

    return {
      href,
      label: i === 0 ? "Home" : route,
      isCurrent: i === routes.length - 1,
    };
  });

  const shouldCollapse = entries.length > MAX_VISIBLE_ITEMS;
  const visibleEntries = shouldCollapse
    ? [entries[0], entries[entries.length - 1]]
    : entries;
  const overflowEntries = shouldCollapse ? entries.slice(1, -1) : [];

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {visibleEntries.map((entry, i) => {
          const isLastVisible = i === visibleEntries.length - 1;

          return (
            <React.Fragment key={entry.href}>
              <BreadcrumbItem>
                {entry.isCurrent ? (
                  <BreadcrumbPage className="capitalize">
                    {entry.label}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={entry.href} className="capitalize">
                    {entry.label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!isLastVisible && <BreadcrumbSeparator />}
              {shouldCollapse && i === 0 && (
                <>
                  <BreadcrumbItem>
                    <DropdownMenu>
                      <DropdownMenuTrigger className="hover:text-foreground hover:cursor-pointer">
                        <BreadcrumbEllipsis />
                        <span className="sr-only">Toggle breadcrumb menu</span>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start">
                        <DropdownMenuGroup>
                          {overflowEntries.map((overflowEntry) => (
                            <DropdownMenuItem
                              key={overflowEntry.href}
                              render={<Link href={overflowEntry.href} />}
                              className="capitalize"
                            >
                              {overflowEntry.label}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                </>
              )}
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
