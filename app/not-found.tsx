import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-32 text-center">
      <h1 className="text-5xl">This page has slipped its clasp</h1>
      <Link href="/" className="btn mt-8">Back home</Link>
    </div>
  );
}
