import { Book, FlaskConical, Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../ui/navigation-menu";
import { buttonVariants } from "@/components/ui/button";
import { ModeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

type MenuItem = {
  title: string;
  url: string;
  description?: string;
  icon?: React.ReactNode;
  items?: MenuItem[];
};

const menu = [
  {
    title: "Home",
    url: "/",
  },
  {
    title: "Features",
    url: "#",
    items: [
      {
        title: "Feature 1",
        description: "Description of Feature 1",
        url: "#",
        icon: <Book className="size-4" />,
      },
      {
        title: "Feature 2",
        description: "Description of Feature 2",
        url: "#",
        icon: <FlaskConical className="size-4" />,
      },
      {
        title: "Feature 3",
        description: "Description of Feature 3",
        url: "#",
        icon: <Tag className="size-4" />,
      },
    ],
  },
  {
    title: "Pricing",
    url: "#",
  },
  {
    title: "Contact",
    url: "#",
  },
];

export function MarketingHeader() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-sm border-b border-border">
      <nav className="hidden lg:flex items-center justify-between container mx-auto p-4">
        <div className="flex items-center gap-6">
          <Link href="/">
            <Image
              src="/logo.svg"
              alt="Logo"
              width={24}
              height={24}
              className="dark:invert"
            />
          </Link>
          <div className="flex items-center gap-6">
            <NavigationMenu>
              <NavigationMenuList>
                {menu.map((item) => renderMenuItem(item))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className={cn(buttonVariants({ variant: "default" }))}
          >
            Log in
          </Link>
          <Link
            href="/register"
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            Register
          </Link>
          <ModeToggle />
        </div>
      </nav>
    </header>
  );
}

const renderMenuItem = (item: MenuItem) => {
  return (
    <NavigationMenuItem key={item.title}>
      {item.items ? (
        <>
          <NavigationMenuTrigger>{item.title}</NavigationMenuTrigger>
          <NavigationMenuContent>
            {item.items.map((subItem) => (
              <NavigationMenuLink key={subItem.title}>
                <SubMenuItem item={subItem} />
              </NavigationMenuLink>
            ))}
          </NavigationMenuContent>
        </>
      ) : (
        <NavigationMenuLink href={item.url}>{item.title}</NavigationMenuLink>
      )}
    </NavigationMenuItem>
  );
};

const SubMenuItem = ({ item }: { item: MenuItem }) => {
  return (
    <NavigationMenuLink
      className="flex gap-3 items-center"
      render={<Link href={item.url} />}
    >
      {item.icon}
      <div>
        <p className="text-sm font-medium leading-none">{item.title}</p>
        <p className="text-sm text-muted-foreground">{item.description}</p>
      </div>
    </NavigationMenuLink>
  );
};
