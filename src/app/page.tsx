import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-12 lg:p-24">
      <div className="relative z-[-1] flex w-full max-w-[800px] place-items-center">
        <Image
          src="/Commodore64BasicAnimated.webp"
          alt="Commodore 64 Basic"
          width={800}
          height={451}
          className="h-auto w-full"
          priority
        />
      </div>
    </main>
  );
}
