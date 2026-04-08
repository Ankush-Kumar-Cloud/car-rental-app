import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="text-gray-500 text-sm mt-60 px-6 md:px-16 lg:px-24 xl:px-32">
      <div className="flex flex-wrap justify-between items-start gap-8 pb-6 border-borderColor border-b">
        <div>
          <img src={assets.logo} alt="logo" className="h-8 md:h-9" />
          <p className="max-w-80 mt-3">
            India’s trusted car rental service with luxury and daily-use
            vehicles for city rides, road trips, and family travel.
          </p>

          <div className="flex items-center gap-3 mt-6">
            <a href="#"><img src={assets.facebook_logo} className="w-5 h-5" alt="" /></a>
            <a href="#"><img src={assets.instagram_logo} className="w-5 h-5" alt="" /></a>
            <a href="#"><img src={assets.twitter_logo} className="w-5 h-5" alt="" /></a>
            <a href="#"><img src={assets.gmail_logo} className="w-5 h-5" alt="" /></a>
          </div>
        </div>

        <div>
          <h2 className="text-base font-medium text-gray-800 uppercase">Quicks Links</h2>
          <ul className="mt-3 flex flex-col gap-1.5 text-sm">
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#">Brows Cars</a>
            </li>
            <li>
              <a href="#">List Your Cars</a>
            </li>
            <li>
              <a href="#">About Us</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-medium text-gray-800 uppercase">Resources</h2>
          <ul className="mt-3 flex flex-col gap-1.5 text-sm">
            <li>
              <a href="#">Help Center</a>
            </li>
            <li>
              <a href="#">Terms and Service</a>
            </li>
            <li>
              <a href="#">Privicy Policy</a>
            </li>
            <li>
              <a href="#">Insurance</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-medium text-gray-800 uppercase">Contact</h2>
          <ul className="mt-3 flex flex-col gap-1.5 text-sm">
            <li>
              1234 laxuary Drive
            </li>
            <li>
              sanfancico linn cia India
            </li>
            <li>
              +91 8080876543
            </li>
            <li>
              <a href="#">car@gmail.com</a>
            </li>
          </ul>
        </div>
      
       
      </div>
      <div className="flex flex-col md:flex-row gap-2 items-center justify-between py-5">
        <p>
          © {new Date().getFullYear()}{" "}
         . All rights reserved.
        </p>
        <ul className="flex items-center gap-4">
          <li>
            <a href="#">Privacy</a>
          </li>
          <li>|</li>
          <li>
            <a href="#">Terms</a>
          </li>
          <li>|</li>
          <li>
            <a href="#">Sitemap</a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Footer;
