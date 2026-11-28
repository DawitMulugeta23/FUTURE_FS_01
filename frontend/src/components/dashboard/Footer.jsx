import { Heart } from "lucide-react";
import { SocialLinks } from "./Sidebar";

export default function Footer() {
  return (
    <footer className="portfolio-footer">
      <p className="footer-copy">
        © 2024 Dawit Mulugeta. All rights reserved.
        <span className="footer-divider">|</span>
        Built with <Heart size={13} className="footer-heart" aria-label="love" />{" "}
        and ☕ for the developer community.
      </p>
      <div className="footer-follow">
        <span>Follow me:</span>
        <SocialLinks compact />
      </div>
    </footer>
  );
}
