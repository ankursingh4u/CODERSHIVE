import Link from 'next/link';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div>
          <Link className="brand" href="/">
            <Logo width={34} height={19} />
            <span className="brand-word">Coders<span className="hive">Hive</span></span>
          </Link>
          <p>Prosper with CodersHive, your centre of international networks.</p>
        </div>
        <div className="cols">
          <div><b>Services</b>
            <Link href="/services">All services</Link>
            <Link href="/grow">Grow your brand</Link>
            <Link href="/global">Go global</Link>
            <Link href="/pricing">Pricing</Link></div>
          <div><b>Resources</b>
            <Link href="/work">Case studies</Link>
            <Link href="/products">Products</Link>
            <Link href="/clients">Client portfolio</Link>
            <Link href="/process">How we work</Link></div>
          <div><b>Company</b>
            <Link href="/team">Team</Link>
            <Link href="/careers">Careers</Link>
            <Link href="/contact">Contact</Link>
            <a href="https://www.instagram.com/codershive.in/" target="_blank" rel="noopener noreferrer">Instagram</a></div>
          <div><b>Legal</b>
            <Link href="/terms">Terms and conditions</Link>
            <Link href="/refund">Refund policy</Link>
            <Link href="/privacy">Privacy policy</Link></div>
        </div>
      </div>
      <div className="wrap">
        <div className="foot-giant" aria-hidden="true">CodersHive<i>.</i></div>
      </div>
      <div className="wrap legal">
        <span>© 2026 CodersHive. All rights reserved.</span>
        <span>Jaipur, IN</span>
        <span>GST No 08AATFC5639C1Z8</span>
      </div>
    </footer>
  );
}
