import { FaLinkedin, FaInstagram, FaFacebook, FaPinterest, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#f1f1f6] mt-20 pt-16 pb-10">

      {/* TOP GRID */}
      <div className="w-[80%] mx-auto grid grid-cols-5 gap-10">

        {/* LOGO COLUMN */}
        <div>
          <div className="flex items-center gap-3 font-bold text-xl">
            <img
              src="https://media-assets.swiggy.com/portal/testing/seo-home/Group.svg"
              alt="swiggy"
              className="w-[200px]"
            />
          </div>
          <p className="text-gray-600 mt-3 text-sm">© 2025 Swiggy Limited</p>
        </div>

        {/* COMPANY */}
        <div>
          <h4 className="font-bold text-lg mb-4">Company</h4>
          <p className="footer-link">About Us</p>
          <p className="footer-link">Swiggy Corporate</p>
          <p className="footer-link">Careers</p>
          <p className="footer-link">Team</p>
          <p className="footer-link">Swiggy One</p>
          <p className="footer-link">Swiggy Instamart</p>
          <p className="footer-link">Swiggy Dineout</p>
          <p className="footer-link">Minis</p>
          <p className="footer-link">Pyng</p>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="font-bold text-lg mb-4">Contact us</h4>
          <p className="footer-link">Help & Support</p>
          <p className="footer-link">Partner with us</p>
          <p className="footer-link">Ride with us</p>

          <h4 className="font-bold text-lg mt-6 mb-3">Legal</h4>
          <p className="footer-link">Terms & Conditions</p>
          <p className="footer-link">Cookie Policy</p>
          <p className="footer-link">Privacy Policy</p>
        </div>

        {/* AVAILABLE IN */}
        <div>
          <h4 className="font-bold text-lg mb-4">Available in:</h4>
          <p className="footer-link">Bangalore</p>
          <p className="footer-link">Gurgaon</p>
          <p className="footer-link">Hyderabad</p>
          <p className="footer-link">Delhi</p>
          <p className="footer-link">Mumbai</p>
          <p className="footer-link">Pune</p>

          <select className="mt-4 bg-[#f1f1f6] border rounded-md px-3 py-2">
            <option>685 cities</option>
          </select>
        </div>

        {/* LIFE AT SWIGGY */}
        <div>
          <h4 className="font-bold text-lg mb-4">Life at Swiggy</h4>
          <p className="footer-link">Explore with Swiggy</p>
          <p className="footer-link">Swiggy News</p>
          <p className="footer-link">Snackables</p>

          <h4 className="font-bold text-lg mt-6 mb-3">Social Links</h4>
          <div className="flex gap-4 text-2xl text-gray-700">
            <FaLinkedin />
            <FaInstagram />
            <FaFacebook />
            <FaPinterest />
            <FaTwitter />
          </div>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="w-[80%] mx-auto my-12 border-t border-gray-400"></div>

      {/* APP DOWNLOAD SECTION */}
      <div className="w-[80%] mx-auto flex justify-between items-center">
        <h2 className="text-xl font-semibold">
          For better experience, download the Swiggy app now
        </h2>
        <div className="flex gap-4">
          <img
            src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
            alt="appstore"
            className="h-12 cursor-pointer hover:scale-105 transition"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
            alt="playstore"
            className="h-12 cursor-pointer hover:scale-105 transition"
          />
        </div>
      </div>
    </footer>
  );
}
