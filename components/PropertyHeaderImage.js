import Image from "next/image";

const PropertyHeaderImage = ({ image }) => {
  const src = image
    ? image.startsWith("http")
      ? image
      : `/images/properties/${image}`
    : "/images/properties/a1.jpg";

  return (
    <section>
      <div className="container-xl m-auto">
        <div className="grid grid-cols-1">
          <Image
            src={src}
            alt="PropertyPulse"
            width={1920}
            height={1080}
            sizes="100vw"
            className="object-cover h-[400px] w-full"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default PropertyHeaderImage;
