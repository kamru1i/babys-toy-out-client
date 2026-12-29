import { Link } from "react-router-dom";
import logo from "../../../assets/toy-logo.svg";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaGithub,
  FaGoogle,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      id="footer"
      className="footer sm:footer-horizontal p-10 lg:p-16 justify-between bg-base-200 text-base-content border-t border-base-300"
    >
      <aside>
        <Link to="/" className="flex items-center gap-1">
          <img className="h-10 w-10" src={logo} alt="Baby's Toy Out logo" />
        </Link>
        <div className="space-y-2">
          <Link to="/" className="font-extrabold text-base lg:text-xl">
            Baby&apos;s <span className="text-[#F79837]">Toy Out</span>
          </Link>

          <p className="flex gap-3 text-lg" aria-label="Social media icons">
            <FaGoogle aria-hidden="true" />
            <FaFacebookF aria-hidden="true" />
            <FaTwitter aria-hidden="true" />
            <FaInstagram aria-hidden="true" />
            <FaGithub aria-hidden="true" />
          </p>

          <p>
            <small>
              Copyright © {new Date().getFullYear()} - All rights reserved
            </small>
          </p>
        </div>
      </aside>
      <nav>
        <h6 className="footer-title">Marketplace</h6>
        <Link to="/" className="link link-hover">
          Home
        </Link>
        <Link to="/allToys" className="link link-hover">
          All Toys
        </Link>
        <Link to="/cart" className="link link-hover">
          Cart
        </Link>
        <Link to="/wishlist" className="link link-hover">
          Wishlist
        </Link>
        <Link to="/blogs" className="link link-hover">
          Blogs
        </Link>
      </nav>

      <nav>
        <h6 className="footer-title">Legal</h6>
        <span className="text-sm">Terms of use</span>
        <span className="text-sm">Privacy policy</span>
        <span className="text-sm">Cookie policy</span>
      </nav>
      <nav>
        <h6 className="footer-title">Contact Us</h6>
        <a href="tel:+8801839006867" className="link link-hover">
          Phone: <span>+880 1839 00 6867</span>
        </a>
        <a href="mailto:contact@babystoyout.com" className="link link-hover">
          Email: <span>contact@babystoyout.com</span>
        </a>
        <span className="text-sm">
          Address:{" "}
          <span>
            4312, Chittagong
            <br /> Bangladesh
          </span>
        </span>
      </nav>
    </footer>
  );
};

export default Footer;
