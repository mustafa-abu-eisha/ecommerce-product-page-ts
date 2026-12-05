import { useEffect, useMemo, useState, type JSX } from "react";

import CartIcon from "./CartIcon";
import type { CartTypes, NavbarPropsTypes } from "../types/productTypes";
import { getImageSrc } from "../utils/getImageSrc";
import CloseIconBtn from "./CloseIconBtn";

import logoIcon from "../assets/images/logo.svg";
import avatarImg from "../assets/images/image-avatar.png";

const navLinks: string[] = ["Collections", "Men", "Women", "About", "Contact"];

export default function Navbar({
  cart,
  handleRemoveProduct,
}: NavbarPropsTypes): JSX.Element {
  const [isCartOpenning, setIsCartOpenning] = useState<boolean>(false);
  const [showMenu, setShowMenu] = useState<boolean>(false);

  const totalQuantities = useMemo(
    (): number =>
      cart.reduce((acc: number, pro: CartTypes) => acc + pro.quantity || 0, 0),
    [cart],
  );

  const handleToggleCart = (): void => {
    setIsCartOpenning((prev) => !prev);
  };

  const handleToggleMenu = (): void => {
    setShowMenu((prev) => !prev);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape" && showMenu) {
        handleToggleMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleToggleMenu, showMenu]);

  const isCartEmpty = totalQuantities === 0;
  return (
    <header>
      <nav className="relative container px-6 xl:px-0 h-17 md:h-28.25 flex items-center justify-between border-b border-b-grayish/35">
        <div className="flex items-center h-full">
          <button
            type="button"
            className="md:hidden mt-1.25 mr-4 cursor-pointer text-dark rounded-2xl hover:text-very-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary focus-visible:text-very-dark"
            aria-label="Open Nav Menu"
            onClick={handleToggleMenu}
          >
            <svg width="16" height="15" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M16 12v3H0v-3h16Zm0-6v3H0V6h16Zm0-6v3H0V0h16Z"
                fill="currentColor"
                fillRule="evenodd"
                className="transition-colors duration-200"
              />
            </svg>
          </button>
          {/* Start Mobile Nav Menu */}
          <div
            className={`model ${showMenu ? "show-nav-menu" : "-left-full"} top-0 md:hidden`}
          >
            <div className="w-62.5 h-full p-6 bg-white">
              <CloseIconBtn
                className="w-3.5 h-3.75 text-dark"
                ariaLabel="Nav Menu"
                handleToggle={handleToggleMenu}
              />
              <ul className="flex flex-col mt-14 gap-8 leading-0">
                {navLinks.map(
                  (link: string): JSX.Element => (
                    <li key={link}>
                      <a
                        href="#"
                        className="flex items-center text-very-dark font-bold text-lg leading-4 rounded-xl relative transition-colors duration-200 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-8 focus-visible:text-primary"
                      >
                        {link}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
          {/* End Mobile Nav Menu */}
          <img src={logoIcon} alt="Sneakers Logo" />
          <ul className="hidden md:flex ml-10 lg:ml-14 gap-8.5 h-full items-center">
            {navLinks.map(
              (link: string): JSX.Element => (
                <li key={link} className="h-full">
                  <a
                    href="#"
                    className="flex items-center h-full text-dark leading-4 rounded-xl relative before:content-[''] before:absolute before:w-full before:h-1 before:left-0 before:bottom-0 before:bg-transparent before:transition-colors before:duration-200 transition-colors duration-200 hover:text-very-dark hover:before:bg-primary focus-visible:outline-2 focus-visible:outline-primary focus-visible:text-very-dark"
                  >
                    {link}
                  </a>
                </li>
              ),
            )}
          </ul>
        </div>
        <div className="flex items-center gap-5.5 lg:gap-11.5">
          <button
            type="button"
            className={`relative ${isCartOpenning ? "text-very-dark" : "text-dark"} rounded-xl hover:text-very-dark hover:cursor-pointer focus-visible:outline-2 outline-offset-8 outline-primary focus-visible:text-very-dark`}
            aria-label="Show/Hide Cart"
            onClick={handleToggleCart}
          >
            {!isCartEmpty && (
              <span className="absolute block pt-0.5 pb-px px-1.75 rounded-r-full rounded-l-full bg-primary text-[10px] leading-2.5 text-white font-bold -top-1.5 -right-2">
                {totalQuantities}
              </span>
            )}
            <CartIcon className="w-5.5 h-5" />
          </button>

          {/* Start Cart Box */}

          {isCartOpenning && (
            <div className="absolute z-10 flex flex-col w-[calc(100%-16px)] sm:w-90 min-h-64 top-19 md:top-23.5 left-2 right-2 sm:right-4 sm:left-auto xl:-right-19 bg-white rounded-lg overflow-hidden shadow-[5px_28px_15px_0px_hsl(220deg_13%_13%/10%)]">
              <p className="text-very-dark px-6 pt-5.5 pb-7.25 border-b border-b-grayish/35 leading-4 font-bold">
                Cart
              </p>
              {isCartEmpty && (
                <p className="text-dark flex-1 flex items-center justify-center font-bold">
                  Your cart is empty.
                </p>
              )}
              {!isCartEmpty && (
                <div className="flex-1 p-6">
                  {cart.map((product: CartTypes): JSX.Element => {
                    const productPrice = product.price;
                    return (
                      <div
                        key={product.id}
                        className="text-dark flex items-center gap-4 mb-6"
                      >
                        <img
                          src={getImageSrc(product.img)}
                          alt={product.title}
                          className="w-12.5 rounded-sm"
                        />
                        <div>
                          <p className="mb-0.5">{product.title}</p>
                          <span>{`$${productPrice.toFixed(2)} x ${product.quantity}`}</span>
                          <span className="text-very-dark font-bold ml-1.5">
                            {`$${(productPrice * product.quantity).toFixed(2)}`}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="text-grayish rounded-2xl ml-auto hover:cursor-pointer hover:text-primary focus-visible:outline-2 focus-visible:text-primary focus-visible:outline-offset-4 focus-visible:outline-primary"
                          aria-label="Remove Product"
                          onClick={() => handleRemoveProduct(product.id)}
                        >
                          <svg
                            width="14"
                            height="16"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden={true}
                          >
                            <path
                              d="M0 2.625V1.75C0 1.334.334 1 .75 1h3.5l.294-.584A.741.741 0 0 1 5.213 0h3.571a.75.75 0 0 1 .672.416L9.75 1h3.5c.416 0 .75.334.75.75v.875a.376.376 0 0 1-.375.375H.375A.376.376 0 0 1 0 2.625Zm13 1.75V14.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 1 14.5V4.375C1 4.169 1.169 4 1.375 4h11.25c.206 0 .375.169.375.375ZM4.5 6.5c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Zm3 0c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Zm3 0c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Z"
                              fill="currentColor"
                              fillRule="nonzero"
                              className="transition-colors duration-200"
                            />
                          </svg>
                        </button>
                      </div>
                    );
                  })}
                  <button
                    type="button"
                    className="w-full h-14 bg-primary text-very-dark rounded-xl font-bold border-2 border-transparent transition-colors duration-200 hover:cursor-pointer hover:bg-primary/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary focus-visible:bg-primary/65"
                  >
                    Checkout
                  </button>
                </div>
              )}
            </div>
          )}

          {/* End Cart Box */}

          <button
            type="button"
            className="rounded-full cursor-pointer transition-colors duration-200 outline-2 outline-transparent hover:outline-primary focus-visible:outline-offset-2 focus-visible:outline-primary"
            aria-label="Open Profile"
          >
            <img src={avatarImg} alt="" className="block w-6 md:w-12.5" />
          </button>
        </div>
      </nav>
    </header>
  );
}
