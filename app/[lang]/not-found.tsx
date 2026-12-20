import Link from "next/link";
import { ui } from "@/lib/content";
export default function NotFound() {
  return (
    <main className="lost" id="main">
      <h1>{ui.fr.nf}</h1><p lang="en">{ui.en.nf}</p>
      <p className="acts"><Link className="btn" href="/fr">{ui.fr.nfBack}</Link> <Link className="btn line" href="/en" lang="en">{ui.en.nfBack}</Link></p>
    </main>
  );
}
