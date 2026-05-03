import ButtonSvg from "../assets/svg/ButtonSvg";

const Button = ({ children, onClick, white, px, href, className }) => {
  const classes = `button relative inline-flex items-center justify-center h-11 transition-colors hover:text-color-1 ${px || "px-11"} ${white ? "text-n-8" : "text-n-1"} ${className || ""} `;

  //   const classes = `
  // button relative inline-flex items-center justify-center h-11
  // transition-colors duration-300
  // hover:text-color-1
  // ${px || "px-11"}
  // ${white ? "text-n-8" : "text-n-1"}
  // ${className || ""}
  // `;

  const spanClass = `relative z-10`;

  //   button
  const renderButton = () => (
    <button className={classes} onClick={onClick}>
      <span className={spanClass}>{children}</span>
      {ButtonSvg(white)}
    </button>
  );

  //   button link
  const renderLink = () => (
    <a href={href} className={classes}>
      <span className={spanClass}>{children}</span>
      {ButtonSvg(white)}
    </a>
  );
  return href ? renderLink() : renderButton();
};

export default Button;
