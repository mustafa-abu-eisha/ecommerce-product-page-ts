import type { JSX } from "react";
import type { NextIconBtnPropsTypes } from "../types/productTypes";

export default function NextIconBtn({
  isMediumHidden,
  selectedImg,
  thumbnails,
  handleNextBtn,
}: NextIconBtnPropsTypes): JSX.Element {
  return (
    <button
      type="button"
      className={`img-control-btn right-4 ${isMediumHidden ? "md:hidden" : "sm:-right-7"}`}
      aria-label="Next"
      disabled={selectedImg === thumbnails.length}
      onClick={handleNextBtn}
    >
      <svg
        width="13"
        height="18"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden={true}
      >
        <path
          d="m2 1 8 8-8 8"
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
