import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Banknote } from "lucide-react";
// ទាញយក Function ពី API របស់អ្នក
import { getSettings } from "../../src/api/settingApi";

const aboutLinks = [
  { name: "About Us", path: "/about" },
  { name: "Contact Us", path: "/contact" },
  { name: "Shipping and Delivery", path: "/shipping-delivery" },
];

const shopLinks = [
  { name: "Skincare", path: "/product" },
  { name: "Makeup", path: "/product/make_up" },
  { name: "Fragrances", path: "/product/fragrances" },
  { name: "Haircare", path: "/product/haircare" },
  { name: "Best Sellers", path: "/best-sellers" },
];

const helpLinks = [
  { name: "FAQs", path: "/faqs" },
  { name: "Shipping and Returns", path: "/shipping-returns" },
  { name: "Privacy Policy", path: "/privacy-policy" },
  { name: "Terms and Conditions", path: "/terms" },
];

const payments = [
  {
    name: "Cash on delivery",
    box: "bg-white text-gray-900",
    icon: <Banknote size={15} className="text-green-600" />,
  },
  { name: "ABA", box: "bg-[#005E7B] text-white tracking-wide" },
  { name: "Wing", box: "bg-[#A4CD39] text-[#1F3D0C]" },
  { name: "ACLEDA", box: "bg-[#0B2F6B] text-[#F5B335] tracking-wide" },
];

const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const FacebookIcon = () => (
  <svg {...iconProps}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const InstagramIcon = () => (
  <svg {...iconProps}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const TiktokIcon = () => (
  <svg {...iconProps}>
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);
const TelegramIcon = () => (
  <svg {...iconProps}>
    <path d="M22 2 11 13" />
    <path d="M22 2l-7 20-4-9-9-4 20-7z" />
  </svg>
);

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [sentEmail, setSentEmail] = useState("");

  // បន្ថែម shop_logo ចូលក្នុង State ដើម
  const [settings, setSettings] = useState({
    shop_name: "Beauty Shop",
    shop_logo: "", // បន្ថែមមួយនេះ
    telegram_link: "#",
    contact_email: "",
    number_phone: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      const data = await getSettings();
      if (data) {
        setSettings((prev) => ({ ...prev, ...data }));
      }
    };
    fetchData();
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const value = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    if (!isValid) {
      setStatus("error");
      return;
    }

    console.log("Subscribe:", value);
    setSentEmail(value);
    setStatus("success");
    setEmail("");
  };

  const linkClass =
    "text-purple-100/90 hover:text-white transition-colors duration-200";

  const socials = [
    { name: "Facebook", href: "#", icon: <FacebookIcon /> },
    { name: "Instagram", href: "#", icon: <InstagramIcon /> },
    { name: "TikTok", href: "#", icon: <TiktokIcon /> },
    {
      name: "Telegram",
      href:
        settings.telegram_link && settings.telegram_link !== "NULL"
          ? settings.telegram_link
          : "#",
      icon: <TelegramIcon />,
    },
  ];

  return (
    <footer className="bg-[#7D2877] text-white mt-[-3%]">
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-10">
        {/* បន្ថែម Logo របស់ហាងនៅទីនេះ */}
        <div className="mb-10 ">
          <Link to="/">
            {settings.shop_logo ? (
              <img
                src={`http://localhost${settings.shop_logo}`}
                alt={settings.shop_name || "Shop Logo"}
                className="h-16 md:h-20 object-contain bg-white/10 p-2 rounded-lg"
               
              />
            ) : (
              
              <h2 className="text-2xl font-bold tracking-wider">
                {settings.shop_name}
              </h2>
            )}
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.8fr] gap-10">
          {/* About */}
          <div>
            <h3 className="font-semibold text-lg mb-5">About</h3>
            <ul className="space-y-3">
              {aboutLinks.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className={linkClass}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-semibold text-lg mb-5">Shop</h3>
            <ul className="space-y-3">
              {shopLinks.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className={linkClass}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-semibold text-lg mb-5">Help</h3>
            <ul className="space-y-3">
              {helpLinks.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className={linkClass}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-lg mb-5">Newsletter</h3>
            <p className="text-purple-100/90 mb-5 leading-6">
              Get skincare tips, new arrivals and special offers in your inbox.
            </p>

            <form
              onSubmit={handleSubscribe}
              noValidate
              className="flex items-center gap-2"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Email"
                className="flex-1 min-w-0 h-11 rounded-md bg-[#6a2065] border border-purple-300/40 px-4 text-white outline-none placeholder:text-purple-200/80 focus:border-white transition-colors"
              />
              <button
                type="submit"
                className="h-11 px-5 rounded-md bg-white text-black font-semibold hover:bg-purple-100 transition-colors"
              >
                Subscribe
              </button>
            </form>

            {status === "success" && (
              <p className="mt-3 text-sm text-green-200">
                ✓ Thank you!{" "}
                <span className="font-semibold text-white">{sentEmail}</span>{" "}
                has been subscribed.
              </p>
            )}

            {status === "error" && (
              <p className="mt-3 text-sm text-yellow-200">
                Please enter a valid email address.
              </p>
            )}

            <p className="text-xs text-purple-100/80 mt-4">
              By subscribing you agree to our{" "}
              <Link to="/privacy-policy" className="underline text-white">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Social + Payments */}
        <div className="mt-10 pt-6 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-5">
            {socials.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target={
                  item.name === "Telegram" && item.href !== "#"
                    ? "_blank"
                    : "_self"
                }
                rel="noreferrer"
                aria-label={item.name}
                className="text-white hover:text-purple-200 hover:scale-125 hover:-translate-y-1 transition-all duration-150"
              >
                {item.icon}
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {payments.map((item) => (
              <span
                key={item.name}
                className={`flex items-center gap-1.5 h-8 px-3 rounded-md text-[13px] font-bold shadow-sm ring-1 ring-white/20 hover:-translate-y-0.5 transition-transform duration-300 ${item.box}`}
              >
                {item.icon}
                {item.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="bg-[#650062] py-5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-center md:text-left text-purple-100/90">
            © 2026 {settings.shop_name || "Beauty Shop"}. All Rights Reserved.
          </p>

          {(settings.number_phone || settings.contact_email) && (
            <div className="text-sm text-purple-100/90 flex flex-col md:flex-row items-center gap-2 md:gap-4">
              {settings.number_phone && settings.number_phone !== "NULL" && (
                <span>Phone: {settings.number_phone}</span>
              )}
              {settings.contact_email && settings.contact_email !== "NULL" && (
                <span>Email: {settings.contact_email}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
