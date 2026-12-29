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
          <div><b>Company</b>
            <Link href="/services">Services</Link><Link href="/products">Products</Link>
            <Link href="/work">Work</Link><Link href="/process">How we work</Link>
            <Link href="/careers">Careers</Link></div>
          <div><b>Explore</b>
            <Link href="/grow">Grow your brand</Link>
            <Link href="/global">Go global</Link><Link href="/team">Team</Link>
            <Link href="/clients">Client portfolio</Link>
            <Link href="/contact">Contact</Link></div>
          <div><b>Legal</b>
            <Link href="/terms">Terms and conditions</Link>
            <Link href="/refund">Refund policy</Link>
            <Link href="/privacy">Privacy policy</Link></div>
          <div><b>Follow</b><a href="https://www.instagram.com/codershive.in/" target="_blank" rel="noopener noreferrer">Instagram</a></div>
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
