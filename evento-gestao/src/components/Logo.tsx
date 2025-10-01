export default function Logo({ src = "/vercel.svg", alt = "Logo" }) {
  return (
    <img
      src={src}
      alt={alt}
      className="w-20 h-20 object-contain"
      style={{ filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.08))" }}
    />
  );
}