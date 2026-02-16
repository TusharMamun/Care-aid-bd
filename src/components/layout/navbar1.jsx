"use client";

import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { IoMdCart } from "react-icons/io";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import Image from "next/image";
import logoimg from "../../../public/assest/logoImges.png";

const Navbar1 = ({ menu = [
  
  { title: "Home", url: "/" },
  { title: "Services", url: "/ServicesPage" }


],
  
  
  
  
  auth = { login: { title: "Login", url: "#" }, signup: { title: "Sign up", url: "#" } }, className }) => {
  return (
    <header className=" z-50 w-full bg-white shadow-sm">
      <section className={cn(" w-11/12 mx-auto", className)}>
        <div className="container">
          {/* Desktop Navigation */}
          <DesktopNav menu={menu} auth={auth} />
          
          {/* Mobile Navigation */}
          <MobileNav menu={menu} auth={auth} />
        </div>
      </section>
    </header>
  );
};

// Desktop Navigation Component - Menu on LEFT side
const DesktopNav = ({ menu, auth }) => (
  <nav className="hidden items-center justify-between lg:flex">
    <div className="flex items-center gap-44">
      {/* Logo */}
      <Logo />
      
      {/* Navigation Menu - Now on LEFT side */}
      <NavigationMenu>
        <NavigationMenuList>
          {menu.map((item) => (
            <DesktopMenuItem key={item.title} item={item} />
          ))}
        </NavigationMenuList>
      </NavigationMenu>
    </div>
    
    {/* Auth Buttons - Now on RIGHT side  conditioanl randering */}
<div className="flex items-center gap-4">
<div><IoMdCart size={35} /></div>
     <div>
       <AuthButtons auth={auth} isMobile={false} />
     </div>
</div>
  </nav>
);

// Mobile Navigation Component - Unchanged
const MobileNav = ({ menu, auth }) => (
  <div className="block lg:hidden">
    <div className="flex items-center justify-between">
      <Logo />
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon">
            <Menu className="size-4" />
          </Button>
        </SheetTrigger>
        <SheetContent className="overflow-y-auto">
          <SheetHeader>
            <SheetTitle>
              <Logo />
            </SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-6 p-4">
            <Accordion type="single" collapsible className="flex w-full flex-col gap-4">
              {menu.map((item) => (
                <MobileMenuItem key={item.title} item={item} />
              ))}
            </Accordion>
            {/* conditial randering */}
            <AuthButtons auth={auth} isMobile={true} />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  </div>
);

// Logo Component
const Logo = () => (
  <Link href="/" className="flex items-center gap-2">
    <Image src={logoimg} width={80} height={70} alt="Logo" priority />
  </Link>
);

// Authentication Buttons Component
const AuthButtons = ({ auth, isMobile }) => {
  const buttonClass = isMobile ? "w-full" : "";
  
  return (
    <div className={`flex gap-2 ${isMobile ? "flex-col" : ""}`}>
      <Button asChild variant="outline" size="sm" className={buttonClass}>
        <Link href={auth.login.url}>{auth.login.title}</Link>
      </Button>
      <Button asChild size="sm" className={buttonClass}>
        <Link href={auth.signup.url}>{auth.signup.title}</Link>
      </Button>
    </div>
  );
};

// Desktop Menu Item
const DesktopMenuItem = ({ item }) => {
  if (item.items) {
    return (
      <NavigationMenuItem>
        <NavigationMenuTrigger>{item.title}</NavigationMenuTrigger>
        <NavigationMenuContent className="bg-popover text-popover-foreground">
          {item.items.map((subItem) => (
            <NavigationMenuLink asChild key={subItem.title}>
              <SubMenuLink item={subItem} />
            </NavigationMenuLink>
          ))}
        </NavigationMenuContent>
      </NavigationMenuItem>
    );
  }

  return (
    <NavigationMenuItem>
      <NavigationMenuLink
        href={item.url}
        className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-accent-foreground"
      >
        {item.title}
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
};

// Mobile Menu Item
const MobileMenuItem = ({ item }) => {
  if (item.items) {
    return (
      <AccordionItem value={item.title} className="border-b-0">
        <AccordionTrigger className="text-md py-0 font-semibold hover:no-underline">
          {item.title}
        </AccordionTrigger>
        <AccordionContent className="mt-2 flex flex-col gap-2">
          {item.items.map((subItem) => (
            <SubMenuLink key={subItem.title} item={subItem} isMobile />
          ))}
        </AccordionContent>
      </AccordionItem>
    );
  }

  return (
    <Link href={item.url} className="text-md font-semibold block py-2">
      {item.title}
    </Link>
  );
};

// SubMenu Link Component
const SubMenuLink = ({ item, isMobile = false }) => {
  const baseClass = "flex flex-row gap-4 rounded-md p-3 leading-none no-underline transition-colors outline-none select-none hover:bg-muted hover:text-accent-foreground";
  const mobileClass = isMobile ? "w-full" : "min-w-80";
  
  return (
    <Link href={item.url} className={cn(baseClass, mobileClass)}>
      {item.icon && <div className="text-foreground">{item.icon}</div>}
      <div>
        <div className="text-sm font-semibold">{item.title}</div>
        {item.description && (
          <p className="text-sm leading-snug text-muted-foreground">
            {item.description}
          </p>
        )}
      </div>
    </Link>
  );
};

export { Navbar1 };