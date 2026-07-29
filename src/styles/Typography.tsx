// src/styles/Typography.tsx
import { type ReactNode, type CSSProperties } from "react";

const TextFloat = ({ children }: { children: ReactNode }) => {
  return <span className="inline text-fade-in">{children}</span>;
};

type TypographyProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export const H1 = ({ children, className = "", style }: TypographyProps) => (
  <h1 
    className={`
      font-quadran 
      font-bold 
      leading-[120%]
      text-[24px] md:text-[32px] lg:text-[46px]
      tracking-[-0.7px] lg:tracking-[-1px]
      ${className}
    `} 
    style={style}
  >
    <TextFloat>{children}</TextFloat>
  </h1>
);

export const H2 = ({ children, className = "", style }: TypographyProps) => (
  <h2 
    className={`
      font-quadran 
      font-semibold 
      leading-[120%]
      text-[20px] md:text-[24px] lg:text-[32px]
      tracking-[-0.7px] lg:tracking-[-1px]
      ${className}
    `} 
    style={style}
  >
    <TextFloat>{children}</TextFloat>
  </h2>
);

export const H3 = ({ children, className = "", style }: TypographyProps) => (
  <h3 
    className={`
      font-quadran 
      font-semibold 
      leading-[120%]
      text-[18px] md:text-[18px] lg:text-[24px]
      tracking-[-0.7px] lg:tracking-[-1px]
      ${className}
    `} 
    style={style}
  >
    <TextFloat>{children}</TextFloat>
  </h3>
);

export const H4 = ({ children, className = "", style }: TypographyProps) => (
  <h4 
    className={`
      font-quadran 
      font-semibold 
      leading-[120%]
      text-[16px] md:text-[16px] lg:text-[18px]
      tracking-[-0.7px] lg:tracking-[-1px]
      ${className}
    `} 
    style={style}
  >
    <TextFloat>{children}</TextFloat>
  </h4>
);

export const P = ({ children, className = "", style }: TypographyProps) => (
  <p
    className={`
      font-quadran 
      font-light
      leading-[120%] md:leading-[18px]
      text-[16px] md:text-[12px] lg:text-[12px]
      tracking-[-0.4px] md:tracking-[-0.3px]
      text-fade-in
      ${className}
    `}
    style={style}
  >
    {children}
  </p>
);

export const SupportingText = ({ children, className = "", style }: TypographyProps) => (
  <p 
    className={`
      font-quadran 
      font-regular 
      leading-[120%]
      text-[12px] md:text-[10px] lg:text-[10px]
      ${className}
    `} 
    style={style}
  >
    {children}
  </p>
);

export const ButtonText = ({ children, className = "", style }: TypographyProps) => (
  <span 
    className={`
      font-quadran 
      font-bold 
      text-[14px] md:text-[12px] lg:text-[12px]
      leading-[120%]
      ${className}
    `} 
    style={style}
  >
    {children}
  </span>
);

const Typography = {
  H1,
  H2,
  H3,
  H4,
  P,
  SupportingText,
  ButtonText,
};

export default Typography;
