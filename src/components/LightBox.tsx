import { useEffect, useState, type JSX } from "react";

import type { LightBoxPropsTypes } from "../types/productTypes";
import { getImageSrc } from "../utils/getImageSrc";
import ThumbnailsBox from "./ThumbnailsBox";
import CloseIconBtn from "./CloseIconBtn";
import PreviousIconBtn from "./PreviousIconBtn";
import NextIconBtn from "./NextIconBtn";

export default function LightBox({
  handleToggleLightBox,
  chosenImg,
  largeImages,
  thumbnails,
}: LightBoxPropsTypes): JSX.Element {
  const [selectedImg, setSelectedImg] = useState<number>(chosenImg);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") {
        handleToggleLightBox();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleToggleLightBox]);

  const handleSelectImg = (num: number): void => {
    setSelectedImg(num);
  };

  const handlePreviousBtn = (): void => {
    if (selectedImg > 1) {
      setSelectedImg(selectedImg - 1);
    }
  };

  const handleNextBtn = (): void => {
    if (selectedImg < thumbnails.length) {
      handleSelectImg(selectedImg + 1);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Product Image Gallery"
      className="model top-0 left-0 flex items-center justify-center"
    >
      <div className="max-w-[calc(100%-16px)] sm:max-w-137.5">
        <CloseIconBtn
          className="w-5 h-5 text-white ml-auto mb-6"
          ariaLabel="Lightbox"
          handleToggle={handleToggleLightBox}
        />
        <div className="relative">
          <img
            src={getImageSrc(largeImages[selectedImg - 1])}
            alt={`Product ${selectedImg} Image`}
            className="rounded-xl sm:mb-10"
          />
          <PreviousIconBtn
            isMediumHidden={false}
            selectedImg={selectedImg}
            handlePreviousBtn={handlePreviousBtn}
          />
          <NextIconBtn
            isMediumHidden={false}
            selectedImg={selectedImg}
            thumbnails={thumbnails}
            handleNextBtn={handleNextBtn}
          />
        </div>
        <ThumbnailsBox
          thumbnails={thumbnails}
          chosenImg={selectedImg}
          handleSelectImg={handleSelectImg}
        />
      </div>
    </div>
  );
}
