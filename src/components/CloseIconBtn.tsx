import type { JSX } from "react";
import type { CloseIconBtnPropsTypes } from "../types/productTypes";

export default function CloseIconBtn({
  className,
  ariaLabel,
  handleToggle,
}: CloseIconBtnPropsTypes): JSX.Element {
  return (
    <button
      type="button"
      className={`${className} cursor-pointer rounded-2xl block hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary focus-visible:text-primary focus:outline-2 focus:outline-offset-4 focus:outline-primary focus:text-primary`}
      autoFocus={true}
      aria-label={`Close ${ariaLabel}`}
      onClick={handleToggle}
    >
      <svg
        viewBox="0 0 14 15"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden={true}
      >
        <path
          d="m11.596.782 2.122 2.122L9.12 7.499l4.597 4.597-2.122 2.122L7 9.62l-4.595 4.597-2.122-2.122L4.878 7.5.282 2.904 2.404.782l4.595 4.596L11.596.782Z"
          fill="currentColor"
          fillRule="evenodd"
          className="transition-colors duration-200"
        />
      </svg>
    </button>
  );
}
