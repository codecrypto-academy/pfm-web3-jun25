import {
  Navbar as HeroUINavbar,
  NavbarContent,
  NavbarMenu,
  NavbarMenuToggle,
  NavbarBrand,
  NavbarItem,
  NavbarMenuItem,
} from "@heroui/navbar";
import { Button } from "@heroui/button";
import { Kbd } from "@heroui/kbd";
import { Link } from "@heroui/link";
import { Input } from "@heroui/input";

import { link as linkStyles } from "@heroui/theme";
import NextLink from "next/link";
import clsx from "clsx";

import { siteConfig } from "@/config/site";
import { ThemeSwitch } from "@/components/theme-switch";
import { WalletButton } from "@/components/wallet-button";
import {
  TwitterIcon,
  GithubIcon,
  DiscordIcon,
  HeartFilledIcon,
  SearchIcon,
  Logo,
} from "@/components/icons";

export const Navbar = () => {
  const searchInput = (
    <Input
      aria-label="Search"
      classNames={{
        inputWrapper: "bg-default-100",
        input: "text-sm",
      }}
      endContent={
        <Kbd className="hidden lg:inline-block" keys={["command"]}>
          K
        </Kbd>
      }
      labelPlacement="outside"
      placeholder="Search..."
      startContent={
        <SearchIcon className="text-base text-default-400 pointer-events-none flex-shrink-0" />
      }
      type="search"
    />
  );

  return (
    <HeroUINavbar maxWidth="xl" position="sticky">
      <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
        <NavbarBrand as="li" className="gap-3 max-w-fit">
          <NextLink className="flex justify-start items-center gap-1" href="/home">
            <Logo />
            <p className="font-bold text-inherit">PFM Web 3.0</p>
          </NextLink>
        </NavbarBrand>
        <ul className="hidden lg:flex gap-4 justify-start ml-2">
          {siteConfig.navItems.map((item) => (
            <NavbarItem key={item.label} className="flex items-center">
              {item.href ? (
                // Unificar Home con Entities y Transfers usando Button estilizado
                <Button
                  as={NextLink}
                  href={item.href}
                  disableRipple
                  className="p-0 bg-transparent data-[hover=true]:bg-transparent h-auto font-medium text-base"
                  radius="sm"
                  variant="light"
                >
                  {item.label}
                </Button>
              ) : item.navItems ? (
                // Elemento con menú desplegable simple
                <div className="relative group">
                  <Button
                    disableRipple
                    className="p-0 bg-transparent data-[hover=true]:bg-transparent h-auto font-medium text-base"
                    radius="sm"
                    variant="light"
                  >
                    {item.label}
                  </Button>
                  <div className="absolute top-full left-0 mt-2 w-64 bg-background opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="py-1">
                      {item.navItems.map((subItem) => (
                        <NextLink
                          key={subItem.href}
                          className={clsx(
                            linkStyles({ color: "foreground" }),
                            "block px-4 py-2 text-sm hover:bg-default-100 transition-colors font-medium",
                            "data-[active=true]:text-primary data-[active=true]:font-medium",
                          )}
                          color="foreground"
                          href={subItem.href}
                        >
                          {subItem.label}
                        </NextLink>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
            </NavbarItem>
          ))}
        </ul>
      </NavbarContent>

      <NavbarContent
        className="hidden sm:flex basis-1/5 sm:basis-full"
        justify="end"
      >
        <NavbarItem className="hidden md:flex">
          <WalletButton />
        </NavbarItem>
      </NavbarContent>

      <NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
        <Link isExternal aria-label="Github" href={siteConfig.links.github}>
          <GithubIcon className="text-default-500" />
        </Link>
        <ThemeSwitch />
        <NavbarMenuToggle />
      </NavbarContent>

      <NavbarMenu>
        {searchInput}
        <div className="mx-4 mt-2 flex flex-col gap-2">
          <NavbarMenuItem>
            <WalletButton />
          </NavbarMenuItem>
          {siteConfig.navMenuItems.map((item, index) => (
            <NavbarMenuItem key={`${item}-${index}`}>
              <Link
                color={
                  index === 2
                    ? "primary"
                    : index === siteConfig.navMenuItems.length - 1
                      ? "danger"
                      : "foreground"
                }
                href="#"
                size="lg"
              >
                {item.label}
              </Link>
            </NavbarMenuItem>
          ))}
        </div>
      </NavbarMenu>
    </HeroUINavbar>
  );
};
