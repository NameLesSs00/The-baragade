"use client";

import Image, { type ImageProps } from "next/image";
import { useState, useEffect } from "react";

import { SITE } from "@/src/shared/config/site-config";

export interface AppImageProps extends Omit<ImageProps, "onError" | "src"> {
  src?: ImageProps["src"] | null;
  fallbackVariant?: "light" | "white";
  fallbackClassName?: string;
  fallbackLogoClassName?: string;
  onError?: (e: React.SyntheticEvent<HTMLImageElement, Event>) => void;
}

export function LogoPlaceholder({
  variant = "light",
  className = "",
  fill = true,
  width,
  height,
  logoClassName = "",
}: {
  variant?: "light" | "white";
  className?: string;
  fill?: boolean;
  width?: number | `${number}`;
  height?: number | `${number}`;
  logoClassName?: string;
}) {
  const isWhite = variant === "white";
  const logoSrc = "/logo.png";

  const containerClasses = [
    fill ? "absolute inset-0" : "relative inline-flex",
    "flex items-center justify-center overflow-hidden select-none",
    isWhite
      ? "bg-gradient-to-br from-[#063e42] via-[#075c61] to-[#063438]"
      : "bg-gradient-to-br from-[#f6f2e9] via-[#fdfcf9] to-[#f0f6f3]",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inlineStyle =
    !fill && width && height
      ? { width: typeof width === "number" ? `${width}px` : width, height: typeof height === "number" ? `${height}px` : height }
      : undefined;

  return (
    <div className={containerClasses} style={inlineStyle} aria-hidden="true">
      <div className="relative flex w-full flex-col items-center justify-center p-3 text-center transition-transform duration-300">
        <Image
          src={logoSrc}
          alt={SITE.brand.name}
          width={240}
          height={80}
          className={`max-h-24 w-auto max-w-[80%] object-contain opacity-75 transition-opacity hover:opacity-90 ${logoClassName}`}
          priority={false}
          unoptimized
        />
      </div>
    </div>
  );
}

export function AppImage({
  src,
  alt,
  fallbackVariant = "light",
  fallbackClassName = "",
  fallbackLogoClassName,
  className,
  fill,
  width,
  height,
  onError,
  ...rest
}: AppImageProps) {
  const [hasError, setHasError] = useState(false);

  // Reset error state whenever the image source changes
  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || (typeof src === "string" && !src.trim()) || hasError) {
    return (
      <LogoPlaceholder
        variant={fallbackVariant}
        className={fallbackClassName || className}
        fill={fill}
        width={width}
        height={height}
        logoClassName={fallbackLogoClassName}
      />
    );
  }

  const isUnoptimizedExternal =
    typeof src === "string" &&
    /^https?:\/\//i.test(src) &&
    !src.includes("hurghadsfariback.premiumasp.net");

  return (
    <Image
      src={src}
      alt={alt || SITE.brand.name}
      className={className}
      fill={fill}
      width={width}
      height={height}
      unoptimized={isUnoptimizedExternal || rest.unoptimized}
      onError={(event) => {
        setHasError(true);
        onError?.(event);
      }}
      {...rest}
    />
  );
}
