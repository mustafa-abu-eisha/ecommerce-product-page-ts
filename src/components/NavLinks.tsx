import type { JSX } from "react";
import type { NavLinksPropsTypes } from "../types/productTypes";

const navLinks: string[] = ["Collections", "Men", "Women", "About", "Contact"];

export default function NavLinks({
  listClassName,
  itemClassName,
  linkClassName,
}: NavLinksPropsTypes): JSX.Element {
  return (
    <ul className={listClassName}>
      {navLinks.map(
        (link: string): JSX.Element => (
          <li key={link} className={itemClassName}>
            <a href="#" className={linkClassName}>
              {link}
            </a>
          </li>
        ),
      )}
    </ul>
  );
}
