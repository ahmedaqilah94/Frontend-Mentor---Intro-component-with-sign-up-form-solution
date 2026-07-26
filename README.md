# Frontend Mentor - Intro component with sign up form solution

This is a solution to the [Intro component with sign up form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/intro-component-with-signup-form-5cf91bd49edda32581d28fd1). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Receive an error message when the `form` is submitted if:
  - Any `input` field is empty. The message for this error should say _"[Field Name] cannot be empty"_
  - The email address is not formatted correctly (i.e. a correct email address should have this structure: `name@host.tld`). The message for this error should say _"Looks like this is not an email"_

### Screenshot

![](./preview.png)

### Links

- Solution URL: [Add solution URL here](https://www.frontendmentor.io/solutions/sign-up-form-with-html-css-and-js-XB3pjCmjeC)
- Live Site URL: [Add live site URL here](https://ahmedaqilah94.github.io/Frontend-Mentor---Intro-component-with-sign-up-form-solution/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Desktop-first workflow

### What I learned

```html

```

```css
.red-border {
  border: 0.2rem solid hsl(0, 100%, 74%);
  &::placeholder {
    color: hsl(0, 100%, 74%);
  }
}
```

```js
const inputs = document.querySelectorAll("input");

inputs.forEach((input) => {
  input.addEventListener("blur", (e) => {
    const errorElements = document.querySelectorAll(
      `[data-name="${e.target.name}"]`,
    );

    if (!e.target.value) {
      e.target.classList.add("red-border");
      e.target.placeholder = "";

      errorElements.forEach((errorElement) => {
        errorElement.classList.remove("non-display");
      });
    } else {
      e.target.classList.remove("red-border");

      errorElements.forEach((errorElement) => {
        errorElement.classList.add("non-display");
      });
    }
  });
});
```

### Useful resources

- [Almadrasa](https://www.almdrasa.com/) - This is an amazing deploma which helped me finally understand HTML CSS JS.

## Author

- Github - [Ahmed Aqilah](https://github.com/ahmedaqilah94)
- Frontend Mentor - [@ahmedaqilah94](https://www.frontendmentor.io/profile/ahmedaqilah94)
