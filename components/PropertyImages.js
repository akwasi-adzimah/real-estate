'use client';
import Image from "next/image";
import { Gallery, Item } from "react-photoswipe-gallery";

const PropertyImages = ({ images = [] }) => {
  if (!images.length) return null;

  const getImageSrc = (img) =>
    img?.startsWith("http") ? img : `/images/properties/${img}`;

  const renderImage = (img, index, colSpanClass = "col-span-1") => {
    const src = getImageSrc(img);

    return (
      <div key={index} className={colSpanClass}>
        <Item original={src} thumbnail={src} width={1920} height={1080}>
          {({ ref, open }) => (
            <button type="button" ref={ref} onClick={open} className="block w-full">
              <Image
                src={src}
                alt="PropertyPulse"
                width={1920}
                height={1080}
                sizes="100vw"
                className="object-cover h-[400px] w-full rounded-xl cursor-zoom-in"
                priority={index === 0}
              />
            </button>
          )}
        </Item>
      </div>
    );
  };

  return (
    <Gallery>
      <section className="bg-blue-50 p-4">
        <div className="container mx-auto">
          {images.length === 1 ? (
            renderImage(images[0], 0, "col-span-1")
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {images.map((img, index) =>
                renderImage(
                  img,
                  index,
                  images.length === 3 && index === 2 ? "col-span-2" : "col-span-1"
                )
              )}
            </div>
          )}
        </div>
      </section>
    </Gallery>
  );
};

export default PropertyImages;
