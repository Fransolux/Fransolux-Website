"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ImageWithLoader from "@/utils/CustomImage/CustomImage";

const SPEED = 270; // milisegundos entre imágenes

export default function ProjectCard({
  href,
  cover,
  title,
  preview = [],
  priority,
}) {
  const [hovering, setHovering] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (!hovering || preview.length < 2) return;

    const timer = setInterval(() => {
      setFrame((current) => (current + 1) % preview.length);
    }, SPEED);

    return () => clearInterval(timer);
  }, [hovering, preview.length]);

  const start = (event) => {
    if (event.pointerType !== "mouse") return; // en celular no se activa
    setShouldLoad(true);
    setHovering(true);
  };

  // Con el teclado, el foco muestra la misma vista previa que el mouse
  const focusStart = (event) => {
    if (!event.currentTarget.matches(":focus-visible")) return;
    setShouldLoad(true);
    setHovering(true);
  };

  const stop = () => {
    setHovering(false);
    setFrame(0);
  };

  return (
    <Link
      href={href}
      onPointerEnter={start}
      onPointerLeave={stop}
      onFocus={focusStart}
      onBlur={stop}
      style={{ position: "relative" }}
    >
      <ImageWithLoader
        src={cover}
        alt={`Ver proyecto: ${title}`}
        fill
        sizes="(max-width: 767px) 100vw, 33vw"
        priority={priority}
      />

      {shouldLoad &&
        preview.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            sizes="(max-width: 767px) 100vw, 33vw"
            loading="eager"
            style={{
              objectFit: "cover",
              zIndex: 1,
              opacity: hovering && i <= frame ? 1 : 0,
            }}
          />
        ))}
    </Link>
  );
}
