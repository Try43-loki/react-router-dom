import React from "react";
import {
    Navbar,
    NavbarBrand,
    NavbarContent,
    NavbarItem,
    NavbarMenuToggle,
    NavbarMenu,
    NavbarMenuItem,
    Button,
    Dropdown,
    DropdownTrigger,
    DropdownMenu,
    DropdownItem,
} from "@heroui/react";
import { NavLink, useNavigate } from "react-router-dom";

export const AcmeLogo = () => {
    return (
        <svg fill="none" height="36" viewBox="0 0 32 32" width="36">
            <path
                clipRule="evenodd"
                d="M17.6482 10.1305L15.8785 7.02583L7.02979 22.5499H10.5278L17.6482 10.1305ZM19.8798 14.0457L18.11 17.1983L19.394 19.4511H16.8453L15.1056 22.5499H24.7272L19.8798 14.0457Z"
                fill="currentColor"
                fillRule="evenodd"
            />
        </svg>
    );
};

export default function NavbarComponent() {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const [isBlogsDropdownOpen, setIsBlogsDropdownOpen] = React.useState(false);

    const menuItems = [
        "Learn",
        "Reference",
        "Community",
        "Blogs",
    ];

    const navigate = useNavigate();

    return (
        <Navbar onMenuOpenChange={setIsMenuOpen} >
            <NavbarContent>
                <NavbarMenuToggle
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    className="sm:hidden"
                />
                <NavbarBrand>
                    <NavLink to="/">
                        <div className="flex items-center gap-2">
                            <AcmeLogo />
                            <p className="font-bold text-inherit">ACME</p>
                        </div>
                    </NavLink>
                </NavbarBrand>
            </NavbarContent>

            <NavbarContent className="hidden sm:flex gap-4" justify="center">
                <NavbarItem>
                    <NavLink className={({ isActive }) => isActive ? "text-primary" : "text-foreground"} to="/learn">
                        Learn
                    </NavLink>
                </NavbarItem>
                <NavbarItem  >
                    <NavLink className={({ isActive }) => isActive ? "text-primary" : "text-foreground"} to="/reference">
                        Reference
                    </NavLink>
                </NavbarItem>
                <NavbarItem>
                    <NavLink className={({ isActive }) => isActive ? "text-primary" : "text-foreground"} to="/community">
                        Community
                    </NavLink>
                </NavbarItem>
                <NavbarItem>
                    <div
                        onMouseEnter={() => setIsBlogsDropdownOpen(true)}
                        onMouseLeave={() => setIsBlogsDropdownOpen(false)}
                    >
                        <Dropdown
                            isOpen={isBlogsDropdownOpen}
                            onOpenChange={setIsBlogsDropdownOpen}
                        >
                            <DropdownTrigger>
                                <Button
                                    variant="light"
                                    className="text-foreground data-[hover=true]:text-primary"
                                    onClick={() => navigate("/blogs")}
                                >
                                    Blogs
                                </Button>
                            </DropdownTrigger>
                            <DropdownMenu
                                aria-label="Blogs menu"
                                onMouseEnter={() => setIsBlogsDropdownOpen(true)}
                                onMouseLeave={() => setIsBlogsDropdownOpen(false)}
                            >
                                <DropdownItem
                                    key="latest"
                                    onPress={() => {
                                        navigate("/blogs/latest");
                                        setIsBlogsDropdownOpen(false);
                                    }}
                                >
                                    Latest
                                </DropdownItem>
                                <DropdownItem
                                    key="popular"
                                    onPress={() => {
                                        navigate("/blogs/popular");
                                        setIsBlogsDropdownOpen(false);
                                    }}
                                >
                                    Popular
                                </DropdownItem>
                            </DropdownMenu>
                        </Dropdown>
                    </div>
                </NavbarItem>
            </NavbarContent>
            <NavbarContent justify="end">
                <NavbarItem>
                    <Button onClick={() => { navigate("/blogs"), { replace: true } }} color="primary" variant="flat">
                        Get Started
                    </Button>
                </NavbarItem>
            </NavbarContent>
            <NavbarMenu>
                {menuItems.map((item, index) => (
                    <NavbarMenuItem key={`${item}-${index}`}>
                        <NavLink
                            className="w-full"
                            color={
                                index === 2 ? "primary" : index === menuItems.length - 1 ? "danger" : "foreground"
                            }
                            to={item}

                        >
                            {item}
                        </NavLink>
                    </NavbarMenuItem>
                ))}
            </NavbarMenu>
        </Navbar>
    );
}

