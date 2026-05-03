import { useLocation } from "react-router-dom";
import { disablePageScroll, enablePageScroll } from "scroll-lock";

import { brainwave } from "../assets";
import { navigation } from "../constant";
import Button from "../components/Button";
import MenuSvg from "../assets/svg/MenuSvg";
import { HamburgerMenu } from "./design/Header";
import { useState } from "react";

const Header = () => {
  const pathname = useLocation();
  //   console.log(pathname);
  const [openNavigation, setOpenNavigation] = useState(false);

  const toggleNaviagtion = () => {
    if (openNavigation) {
      setOpenNavigation(false);
      enablePageScroll();
    } else {
      setOpenNavigation(true);
      disablePageScroll();
    }
  };
  const handleClick = () => {
    if (!openNavigation) return;
    enablePageScroll();
    setOpenNavigation(false);
  };
  return (
    <div
      className={`fixed top-0 left-0 w-full z-50  border-b border-n-6 lg:bg-n-8/90 lg:backdrop-blur-sm ${openNavigation ? "bg-n-8" : "bg-n-8/90 backdrop-blur-sm"}`}
    >
      <div className="flex items-center px-5 lg:px-7.5 xl:px-10 max-lg:py-4">
        <a href="#hero" className="block w-[12rem] xl:mr-8">
          <img src={brainwave} alt="brainwave" width={190} height={40} />
        </a>

        <nav
          className={`${openNavigation ? "flex" : "hidden"} fixed top-[5rem] right-0 left-0 bottom-0 bg-n-8 lg:static lg:flex lg:mx-auto lg:bg-transparent`}
        >
          <div className="flex flex-col items-center justify-center relative lg:flex-row m-auto">
            {navigation.map((items) => (
              <a
                key={items.id}
                href={items.url}
                onClick={handleClick}
                className={`block relative text-n-1 text-2xl font-code uppercase hover:text-color-1 transition-colors ${items.onlyMobile ? "lg:hidden" : ""} py-6 px-6 md:py-8 lg:mr-0.25 lg:text-xs lg:font-medium ${items.url === pathname.hash ? "z-2 lg:text-n-1 " : " lg:text-n-1/50"} lg:leading-5 xl:px-12 lg:hover:text-n-1 `}
              >
                {items.title}
              </a>
            ))}
          </div>
          <HamburgerMenu />
        </nav>

        <a
          href="#signup"
          className="text-n-1/50 hidden mr-8 hover:text-n-1 transition-colors lg:text-n-1 lg:block"
        >
          New Account{" "}
        </a>
        <Button className={`hidden lg:flex`} href={"#signin"}>
          Sign In
        </Button>
        <Button
          className="ml-auto lg:hidden"
          px="px-3"
          onClick={toggleNaviagtion}
        >
          <MenuSvg openNavigation={openNavigation} />
        </Button>
      </div>
    </div>
  );
};

export default Header;
