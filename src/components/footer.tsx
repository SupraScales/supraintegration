import Link from "next/link";

const serviceLinks = [
  "Business command center",
  "Autonomous front office",
  "Revenue operations",
  "Founder offload",
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <div className="footer-brand">
          <b>SUPRA<span>INTEGRATION</span></b>
          <p>Connected business systems that make revenue, operations, and team ownership easier to see and manage.</p>
        </div>
        <div>
          <h3>Navigate</h3>
          <Link href="/#command">Command center</Link>
          <Link href="/#agents">Modules</Link>
          <Link href="/#flow">System flow</Link>
          <Link href="/#system">Process</Link>
          <Link href="/partners">Strategic partners</Link>
          <Link href="/#contact">Contact</Link>
        </div>
        <div>
          <h3>Build</h3>
          {serviceLinks.map((item) => <span key={item}>{item}</span>)}
        </div>
        <div>
          <h3>Contact</h3>
          <a href="mailto:hello@supraintegration.ai">hello@supraintegration.ai</a>
          <a href="tel:+18018709331">801-870-9331</a>
          <span>Salt Lake City, Utah</span>
          <span>US businesses only</span>
        </div>
      </div>
      <div className="site-footer-bottom">
        <span>Supra Integration — a SupraScales company</span>
        <span>supraintegration.ai</span>
      </div>
    </footer>
  );
}
