export interface CartTypes {
  id: number;
  title: string;
  price: number;
  quantity: number;
  img: string;
}

export interface NavbarPropsTypes {
  cart: CartTypes[];
  handleRemoveProduct: (id: number) => void;
}

export interface ProductCardPropsTypes {
  handleAddProduct: (product: CartTypes) => void;
}

export interface ThumbnailsBoxPropsTypes {
  thumbnails: string[];
  chosenImg: number;
  handleSelectImg: (num: number) => void;
}

export interface LightBoxPropsTypes {
  handleToggleLightBox: () => void;
  chosenImg: number;
  largeImages: string[];
  thumbnails: string[];
}

export interface CartIconPropsTypes {
  className: string;
}
export interface CloseIconBtnPropsTypes {
  className: string;
  ariaLabel: string;
  handleToggle: () => void;
}
export interface PreviousIconBtnPropsTypes {
  isMediumHidden: boolean;
  selectedImg: number;
  handlePreviousBtn: () => void;
}
export interface NextIconBtnPropsTypes {
  isMediumHidden: boolean;
  selectedImg: number;
  thumbnails: string[];
  handleNextBtn: () => void;
}
