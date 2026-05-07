"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-col">
          <h3>Unnat Maharashtra Abhiyan</h3>
          <p>
            A program of the Department of Higher and Technical Education,
            Government of Maharashtra, implemented by CTARA, IIT Bombay.
          </p>

          <p className="footer-email">
            📧 uma.iitbombay@gmail.com
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <Link href="#">About UMA</Link>
          <Link href="#">Programs</Link>
          <Link href="#">Team</Link>
          <Link href="#">Applying to UMA</Link>
          <Link href="#">Participating Institutes</Link>
          <Link href="#">Resources</Link>
        </div>

        {/* RESOURCES */}
        <div className="footer-col">
          <h4>Resources</h4>
          <Link href="#">APAV Videos</Link>
          <Link href="#">Course Materials</Link>
          <Link href="#">Annual Reports</Link>
          <Link href="#">Policy Documents</Link>
          <Link href="#">CTARA Page</Link>
          <Link href="#">DTE Maharashtra</Link>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>
          © 2025 Unnat Maharashtra Abhiyan, IIT Bombay. Govt. of Maharashtra programme.
        </p>

        <div className="footer-logos">
          <span>IIT Bombay</span>
          <span>CTARA</span>
          <span>Govt. Maharashtra</span>
        </div>
      </div>

    </footer>
  );
}








