import { useRef, useState, type JSX } from "react";

import CartIcon from "./CartIcon";
import { getImageSrc } from "../utils/getImageSrc";
import ThumbnailsBox from "./ThumbnailsBox";
import LightBox from "./LightBox";
import type { CartTypes, ProductCardPropsTypes } from "../types/productTypes";
import PreviousIconBtn from "./PreviousIconBtn";
import NextIconBtn from "./NextIconBtn";
import { product } from "../data/product";

const largeImages = product.largImages;
const thumbnails = product.thumbnails;

export default function ProductCard({
  handleAddProduct,
}: ProductCardPropsTypes): JSX.Element {
  const lightBoxDialogRef = useRef<HTMLDialogElement>(null);
  const [chosenImg, setChosenImg] = useState<number>(1);
  const [openLightBox, setOpenLightBox] = useState<boolean>(false);
  const [quantity, setQuantity] = useState<number>(0);

  const productPrice = product.price;
  const priceAfterDisc = productPrice - (productPrice * product.discount) / 100;

  const handleSelectImg = (num: number): void => {
    setChosenImg(num);
  };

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

  const handleOpenLightBoxDialog = (): void => {
    setOpenLightBox(true);
    requestAnimationFrame(() => {
      lightBoxDialogRef.current?.showModal();
    });
  };
  const handleCloseLightBoxDialog = (): void => {
    setOpenLightBox(false);

    lightBoxDialogRef.current?.close();
  };

  const handleIncreaseQuantity = (): void => {
    setQuantity((prev) => prev + 1);
  };

  const handleDecreaseQuantity = (): void => {
    setQuantity((prev) => (prev === 0 ? prev : prev - 1));
  };

  const handleAddToCart = (): void => {
    const newProduct: CartTypes = {
      id: product.id,
      title: product.title,
      price: priceAfterDisc,
      quantity: quantity,
      img: thumbnails[chosenImg - 1],
    };

    handleAddProduct(newProduct);
    setQuantity(0);
  };

  return (
    <>
      <section className="grid grid-cols-1 md:grid-cols-2 items-center md:gap-12 lg:gap-31 md:px-6 lg:px-12 md:pt-22.5">
        <div className="relative">
          <button
            type="button"
            className="block md:mb-7 w-full md:rounded-xl overflow-hidden cursor-pointer focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-primary"
            aria-label="Open LightBox"
            onClick={handleOpenLightBoxDialog}
          >
            <img
              src={getImageSrc(largeImages[chosenImg - 1])}
              alt={`${product.title} - View`}
              className="max-h-75 sm:max-h-100 md:max-h-full w-full object-cover"
            />
          </button>
          <PreviousIconBtn
            isMediumHidden={true}
            selectedImg={chosenImg}
            handlePreviousBtn={handlePreviousBtn}
          />
          <NextIconBtn
            isMediumHidden={true}
            selectedImg={chosenImg}
            thumbnails={thumbnails}
            handleNextBtn={handleNextBtn}
          />
          <ThumbnailsBox
            thumbnails={thumbnails}
            chosenImg={chosenImg}
            handleSelectImg={handleSelectImg}
          />
        </div>
        <div className="p-6 md:p-0">
          <div className="flex flex-col gap-3 lg:gap-5">
            <h1 className="order-2 text-3xl md:text-[2.75rem] leading-8.5 md:leading-12 text-very-dark font-bold">
              {product.title}
            </h1>
            <h2 className="order-1 text-dark font-black uppercase text-sm leading-4 tracking-widest">
              {product.company}
            </h2>
          </div>
          <p className="text-dark text-[15px] lg:text-[1rem] mt-5 lg:mt-9.5">
            {product.body}
          </p>
          <div className="flex lg:flex-col lg:gap-4 items-center lg:items-start justify-between mt-8 lg:mt-6.5 mb-7 lg:mb-9.5">
            <div className="flex items-center gap-4">
              <p className="text-[1.75rem] text-very-dark font-bold leading-6">
                {`$${priceAfterDisc.toFixed(2)}`}
              </p>
              <span className="px-2.5 py-1.5 font-bold leading-4 bg-very-dark text-white rounded-md">
                {`${product.discount}%`}
              </span>
            </div>
            <p className="text-dark font-bold line-through leading-4">
              {`$${productPrice.toFixed(2)}`}
            </p>
          </div>
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="w-full lg:w-39 h-14 flex justify-between items-center bg-light rounded-xl overflow-hidden">
              <button
                type="button"
                className="quantity-control-btn rounded-l-xl"
                aria-label="Decrease Quantity"
                onClick={handleDecreaseQuantity}
              >
                <svg
                  width="12"
                  height="4"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden={true}
                >
                  <path
                    d="M11.357 3.332A.641.641 0 0 0 12 2.69V.643A.641.641 0 0 0 11.357 0H.643A.641.641 0 0 0 0 .643v2.046c0 .357.287.643.643.643h10.714Z"
                    fill="currentColor"
                    fillRule="nonzero"
                    className="transition-colors duration-200"
                  />
                </svg>
              </button>
              <span
                className="text-very-dark font-bold leading-4"
                aria-live="polite"
              >
                {quantity}
              </span>
              <button
                type="button"
                className="quantity-control-btn rounded-r-xl"
                aria-label="Increase Quantity"
                onClick={handleIncreaseQuantity}
              >
                <svg
                  width="12"
                  height="12"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden={true}
                >
                  <path
                    d="M12 7.023V4.977a.641.641 0 0 0-.643-.643h-3.69V.643A.641.641 0 0 0 7.022 0H4.977a.641.641 0 0 0-.643.643v3.69H.643A.641.641 0 0 0 0 4.978v2.046c0 .356.287.643.643.643h3.69v3.691c0 .356.288.643.644.643h2.046a.641.641 0 0 0 .643-.643v-3.69h3.691A.641.641 0 0 0 12 7.022Z"
                    fill="currentColor"
                    fillRule="nonzero"
                    className="transition-colors duration-200"
                  />
                </svg>
              </button>
            </div>
            <button
              type="button"
              className="flex items-center lg:flex-1 justify-center gap-4 h-14 rounded-xl bg-primary text-very-dark font-bold cursor-pointer shadow-[0px_20px_15px_5px_hsl(26deg_100%_55%/18%)] lg:shadow-none transition-colors duration-200 hover:bg-primary/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary focus-visible:bg-primary/65 disabled:cursor-not-allowed"
              disabled={quantity === 0}
              onClick={handleAddToCart}
            >
              <CartIcon className="w-4.5 h-4.5" />
              Add to cart
            </button>
          </div>
        </div>
      </section>
      {openLightBox && (
        <LightBox
          dialogRef={lightBoxDialogRef as unknown as HTMLDialogElement}
          chosenImg={chosenImg}
          largeImages={largeImages}
          thumbnails={thumbnails}
          handleCloseLightBox={handleCloseLightBoxDialog}
          handleSelectImg={handleSelectImg}
        />
      )}
    </>
  );
}
