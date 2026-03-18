import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Kbd } from "@heroui/kbd";
import { Link } from "@heroui/link";
import clsx from "clsx";
import NextLink from "next/link";
import { link as linkStyles } from "@heroui/theme";
import { GradientText } from "../gradientText/gradientText";

import { siteConfig } from "@/config/site";
import { ThemeSwitch } from "@/components/theme-switch";
import {
  TwitterIcon,
  GithubIcon,
  DiscordIcon,
  HeartFilledIcon,
  SearchIcon,
  Logo,
} from "@/components/icons";

export const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-0 z-50 h-screen w-72 border-r border-divider bg-background/70 backdrop-blur-md">
      <div className="flex h-full flex-col px-4 py-6">
        {/* Logo */}
        <div className="mb-8">
          <NextLink className="flex items-center gap-2" href="/">
            <Logo />
            <GradientText
                text="LAFIN"
                colors={["#ff4500", "#06b6d4", "#ff6000", "#8b5cf6"]}
                size="text-3xl"
                weight="font-extrabold"
                speed={8}
            />
                        </NextLink>
        </div>

        {/* Search */}
        <div className="mb-6">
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
            placeholder="Search..."
            startContent={
              <SearchIcon className="pointer-events-none flex-shrink-0 text-base text-default-400" />
            }
            type="search"
          />
        </div>

        {/* Nav items */}
        <nav className="flex flex-col gap-2">
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.href}
              as={NextLink}
              className={clsx(
                linkStyles({ color: "foreground" }),
                "w-full rounded-lg px-3 py-2 transition hover:bg-default-100",
                "data-[active=true]:bg-primary/10 data-[active=true]:text-primary data-[active=true]:font-medium"
              )}
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Spacer */}
        <div className="flex-grow" />

        {/* Social links */}
        <div className="mb-4 flex items-center gap-3">
          <Link isExternal href={siteConfig.links.twitter} title="Twitter">
            <TwitterIcon className="text-default-500" />
          </Link>
          <Link isExternal href={siteConfig.links.discord} title="Discord">
            <DiscordIcon className="text-default-500" />
          </Link>
          <Link isExternal href={siteConfig.links.github} title="GitHub">
            <GithubIcon className="text-default-500" />
          </Link>
          <ThemeSwitch />
        </div>

        {/* Sponsor button */}
        <Button
          isExternal
          as={Link}
          className="justify-start text-sm font-normal text-default-600 bg-default-100"
          href={siteConfig.links.sponsor}
          startContent={<HeartFilledIcon className="text-danger" />}
          variant="flat"
        >
          Sponsor
        </Button>
      </div>
    </aside>
  );
};