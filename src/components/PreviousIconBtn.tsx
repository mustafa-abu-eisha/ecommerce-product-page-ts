import type { JSX } from "react";
import type { PreviousIconBtnPropsTypes } from "../types/productTypes";

export default function PreviousIconBtn({
  isMediumHidden,
  selectedImg,
  handlePreviousBtn,
}: PreviousIconBtnPropsTypes): JSX.Element {
  return (
    <button
      type="button"
      className={`img-control-btn left-4 ${isMediumHidden ? "md:hidden" : "sm:-left-7"}`}
      aria-label="Previous"
      disabled={selectedImg === 1}
      onClick={handlePreviousBtn}
    >
      <svg
        width="12"
        height="18"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden={true}
      >
        <path
          d="M11 1 3 9l8 8"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          fillRule="evenodd"
          className="transition-colors duration-200"
        />
      </svg>
    </button>
  );
}
