# Frontend Mentor - E-commerce product page solution

This is a solution to the [E-commerce product page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/ecommerce-product-page-UPsZ9MJp6).

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Open a lightbox gallery by clicking on the large product image
- Switch the large product image by clicking on the small thumbnail images
- Add items to the cart
- View the cart and remove items from it

### Screenshot

|                                             Design With Cart                                              |                                           Design Without Cart                                            |
| :-------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------: |
| <img src="./docs/screenshots/design-with-cart.png" width="100%" alt="Design With Cart Open Screenshot" /> | <img src="./docs/screenshots/design-screenshot.png" width="100%" alt="Design Without Cart Screenshot" /> |

|                                      LightBox Screenshot                                       |
| :--------------------------------------------------------------------------------------------: |
| <img src="./docs/screenshots/lightbox-screenshot.png" width="50%" alt="Lightbox Screenshot" /> |

### Links

- [GitHub Repository](https://github.com/mustafa-abu-eisha/ecommerce-product-page-ts)
- [Live Demo](https://ecommerce-product-page-ts-live.pages.dev/)

## My process

### Built with

- Semantic HTML5 markup
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library
- [TypeScript](https://www.typescriptlang.org/) - Static type checking
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Vite](https://vitejs.dev/) - Frontend build tool
- [Cloudflare Pages](https://pages.cloudflare.com/) - Deployment and hosting

### What I learned

Building this project with **React**, **TypeScript**, and **Tailwind CSS** reinforced my understanding of strongly-typed component props, state management for interactive UI components (like the shopping cart and image lightbox), and responsive utility classes.

Defining strict TypeScript interfaces for product and cart items helped prevent runtime bugs and improved code maintainability:

```tsx
export interface CartTypes {
  id: number;
  title: string;
  price: number;
  quantity: number;
  img: string;
}

const handleAddProduct = (product: CartTypes): void => {
  setCart((prev: CartTypes[]): CartTypes[] => {
    const existingProduct = prev.find((pro) => pro.id === product.id);

    if (existingProduct) {
      return prev.map((pro) =>
        pro.id === product.id
          ? { ...pro, quantity: pro.quantity + product.quantity }
          : pro,
      );
    }

    return [...prev, product];
  });
};
```

I also practiced managing keyboard navigation (Escape) and modal overlay states in React to make the desktop lightbox gallery accessible and intuitive.

### Continued development

In future projects, I plan to continue focusing on:

- Enhancing keyboard accessibility and ARIA attributes for interactive modals, drawers, and carousels.

- Writing unit and component tests using Vitest and React Testing Library to verify cart calculations and UI interactions.

- Optimizing image loading strategies and bundle performance.

### Useful resources

- [React Documentation](https://react.dev/) - Reference for hooks, state management, and UI patterns.
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - Helped with typing event handlers, state hooks, and component props cleanly.
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Essential reference for responsive breakpoints, custom colors, and state variants (hover:, focus-visible:).

## Author

- [Frontend Mentor Profile](https://www.frontendmentor.io/profile/mustafa-abu-eisha)
- [GitHub Profile](https://github.com/mustafa-abu-eisha)
- [LinkedIn Profile](https://www.linkedin.com/in/mustafaabueisha)

## Acknowledgments

Thanks to Frontend Mentor for providing realistic design challenges that help improve frontend development skills through hands-on practice.
