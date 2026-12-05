import type { JSX } from "react";
import type { ThumbnailsBoxPropsTypes } from "../types/productTypes";
import { getImageSrc } from "../utils/getImageSrc";

export default function ThumbnailsBox({
  thumbnails,
  chosenImg,
  handleSelectImg,
}: ThumbnailsBoxPropsTypes): JSX.Element {
  return (
    <div className="hidden md:flex gap-8 justify-center">
      {thumbnails.map((img: string, index: number): JSX.Element => {
        const isChosenImg = chosenImg === index + 1;
        const imgNumber = index + 1;
        return (
          <button
            key={img}
            type="button"
            className={`max-w-22 relative rounded-xl overflow-hidden outline-2 ${isChosenImg ? "outline-primary" : "outline-transparent"} cursor-pointer before:content-[''] before:absolute before:w-full before:h-full before:rounded-xl ${isChosenImg ? "before:bg-white/75" : "before:bg-transparent"} before:left-0 before:top-0 before:transition-colors before:duration-200 hover:before:bg-white/45 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-primary`}
            aria-label={`Select Product Thumbnail ${imgNumber}`}
            onClick={() => handleSelectImg(imgNumber)}
          >
            <img
              src={getImageSrc(img)}
              alt={`Product ${imgNumber} Thumbnail`}
            />
          </button>
        );
      })}
    </div>
  );
}
