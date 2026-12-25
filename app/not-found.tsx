import Link from "next/link";

export default function NotFound() {
  return <div className="reader">
    <span className="eyebrow">404</span><h1>Page not found</h1>
    <div className="actions"><Link href="/">Home</Link><Link href="/#projects">Projects</Link><Link href="/logs">Writing</Link></div>
  </div>;
}
