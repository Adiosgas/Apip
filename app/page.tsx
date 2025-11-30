import Image from "next/image";

export default function Home() {
  return (
<div className="container mx-auto p-4 flex flex-col items-center justify-center min-h-screen">
  <h1 className="text-4xl font-bold mb-4">Welcome to My Next.js App!</h1>
  <p className="text-lg mb-8 text-center">
    This is a simple starter template for a Next.js application with Tailwind CSS.
  </p>
  <Image
    src="/nextjs-logo.png" // Make sure to have this image in the public folder
    alt="Next.js Logo"
    width={200}
    height={200}
    className="mb-8"
  />
  <a
    href="https://nextjs.org/docs"
    target="_blank"
    rel="noopener noreferrer"
    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
  >
    Read the Docs
  </a>  
</div>
  );
}
