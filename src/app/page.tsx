

// export default function Home() {
//   return (
//     <main className="flex flex-1 items-center justify-center p-8">
//       <div className="text-center">
//         <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
//           Welcome to
//         </p>
//         <h1 className="text-4xl font-bold tracking-tight">M2 Next.js Shop</h1>
//       </div>
//     </main>
//   );
// }

import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="mb-4 text-3xl font-bold">
          Next.js Search Project
        </h1>

        <Link
          href="/products"
          className="rounded-lg bg-blue-600 px-6 py-3 text-white"
        >
          View Products
        </Link>
      </div>
    </main>
  );
}
