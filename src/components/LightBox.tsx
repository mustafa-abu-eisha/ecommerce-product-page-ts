import { type JSX } from "react";

import type { LightBoxPropsTypes } from "../types/productTypes";
import { getImageSrc } from "../utils/getImageSrc";
import ThumbnailsBox from "./ThumbnailsBox";
import CloseIconBtn from "./CloseIconBtn";
import PreviousIconBtn from "./PreviousIconBtn";
import NextIconBtn from "./NextIconBtn";

export default function LightBox({
  dialogRef,
  chosenImg,
  largeImages,
  thumbnails,
  handleCloseLightBox,
  handleSelectImg,
}: LightBoxPropsTypes): JSX.Element {
  const handlePreviousBtn = (): void => {
    if (chosenImg > 1) {
      handleSelectImg(chosenImg - 1);
    }
  };

  const handleNextBtn = (): void => {
    if (chosenImg < thumbnails.length) {
      handleSelectImg(chosenImg + 1);
    }
  };

  return (
    <dialog
      ref={dialogRef as unknown as import("react").Ref<HTMLDialogElement>}
      onCancel={handleCloseLightBox}
      onClose={handleCloseLightBox}
      className="m-auto bg-transparent backdrop:bg-black/75 max-w-2xl w-full overflow-visible px-4 sm:px-0 flex items-center justify-center"
    >
      <div className="max-w-full sm:max-w-137.5">
        <CloseIconBtn
          className="w-5 h-5 text-white ml-auto mb-6"
          ariaLabel="Lightbox"
          handleClose={handleCloseLightBox}
        />
        <div className="relative">
          <img
            src={getImageSrc(largeImages[chosenImg - 1])}
            alt={`Product ${chosenImg} Image`}
            className="rounded-xl md:mb-10"
          />
          <PreviousIconBtn
            isMediumHidden={false}
            selectedImg={chosenImg}
            handlePreviousBtn={handlePreviousBtn}
          />
          <NextIconBtn
            isMediumHidden={false}
            selectedImg={chosenImg}
            thumbnails={thumbnails}
            handleNextBtn={handleNextBtn}
          />
        </div>
        <ThumbnailsBox
          thumbnails={thumbnails}
          chosenImg={chosenImg}
          handleSelectImg={handleSelectImg}
        />
      </div>
    </dialog>
  );
}
