import Link from "next/link";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { NavItem } from "@/lib/site-config";

type NavDropdownProps = {
  item: NavItem;
};

export function NavDropdown({ item }: NavDropdownProps) {
  if (!item.items) {
    return (
      <Link
        href={item.href ?? "#"}
        className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
      >
        {item.label}
      </Link>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="inline-flex items-center gap-1 text-sm font-medium text-foreground/80 outline-none transition-colors hover:text-foreground">
        {item.label}
        <ChevronDown className="h-3.5 w-3.5 opacity-60" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64 p-2">
        {item.items.map((subItem) => (
          <DropdownMenuItem key={subItem.href} asChild>
            <Link href={subItem.href} className="flex flex-col gap-0.5 p-2">
              <span className="font-medium">{subItem.title}</span>
              {subItem.description && (
                <span className="text-xs text-muted-foreground">
                  {subItem.description}
                </span>
              )}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
