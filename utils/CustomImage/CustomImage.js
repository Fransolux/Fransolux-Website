/* eslint-disable jsx-a11y/alt-text */
"use client";

import { useState } from "react";
import Image, { getImageProps } from "next/image";

import styles from "./customimage.module.css";

const MOBILE_MEDIA = "(max-width: 600px)";

// Los GIF y WebP pueden ser animados: se sirven tal cual, sin pasar por el
// optimizador de Next (que puede dejarlos en un solo fotograma).
const canAnimate = (src) =>
  typeof src === "string" && /\.(gif|webp)$/i.test(src.split("?")[0]);

function ImageWithLoader({
  alt = "",
  onLoad,
  fill = false,
  mobile,
  sizes = "100vw",
  unoptimized, // si lo pasás, manda sobre el automático
  ...props
}) {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoad = (event) => {
    setIsLoading(false);
    if (onLoad) onLoad(event);
  };

  const className = `${styles.image} ${
    fill ? styles.fillImage : ""
  } ${!isLoading ? styles.loaded : ""}`;

  const handleRef = (el) => {
    if (el?.complete) setIsLoading(false);
  };

  const skipOptimizer = unoptimized ?? canAnimate(props.src);

  let content;

  if (mobile) {
    const { props: desktopImg } = getImageProps({
      ...props,
      alt,
      fill,
      sizes,
      unoptimized: skipOptimizer,
    });
    const { props: mobileImg } = getImageProps({
      ...mobile,
      alt,
      fill,
      sizes,
      unoptimized: unoptimized ?? canAnimate(mobile.src),
    });

    content = (
      <picture>
        <source
          media={MOBILE_MEDIA}
          srcSet={mobileImg.srcSet}
          width={mobileImg.width}
          height={mobileImg.height}
        />
        <img
          {...desktopImg}
          ref={handleRef}
          onLoad={handleLoad}
          className={className}
        />
      </picture>
    );
  } else {
    content = (
      <Image
        {...props}
        alt={alt}
        fill={fill}
        sizes={fill ? sizes : undefined}
        unoptimized={skipOptimizer}
        onLoad={handleLoad}
        className={className}
      />
    );
  }

  return (
    <div className={`${styles.container} ${fill ? styles.fillContainer : ""}`}>
      {isLoading && <div className={styles.loader} />}
      {content}
    </div>
  );
}

export default ImageWithLoader;
