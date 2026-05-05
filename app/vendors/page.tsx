"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

function Toast({ message, show }: { message: React.ReactNode; show: boolean }) {
  return (
    <div
      className={`fixed z-[100] top-8 left-1/2 -translate-x-1/2 transition pointer-events-none ${
        show ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"
      }`}
      aria-live="polite"
    >
      <div className="py-3 px-7 rounded-xl shadow-2xl bg-gradient-to-br from-fuchsia-500 to-purple-700 text-white text-lg font-semibold border border-purple-200 min-w-[225px] text-center">
        {message}
      </div>
    </div>
  );
}

const vendors = [
  {
    name: "Hughes Furniture",
    img: "/vendorimages/hughes.png",
    link: "https://hughesfurniture.com",
  },
  {
    name: "Liberty Furniture",
    img: "/vendorimages/libertyfurniture.png",
    link: "https://www.mylibertyfurniture.com/",
  },
  {
    name: "Minhas Furniture",
    img: "/vendorimages/minhas.jpg",
    link: "https://minhasfurniture.ca/",
  },
  {
    name: "La Vida Abode",
    img: "/vendorimages/lavivaabode.png",
    link: "https://www.lavidaabode.com/",
  },
  {
    name: "Ashley Furniture",
    img: "/vendorimages/ashley.png",
    link: "https://ashleyfurniture.com",
  },
];

type OrderInfo = {
  name: string;
  phone: string;
  email: string;
  notes: string;
  pageUrl: string;
};

export default function Vendors() {
  const [iframeVendor, setIframeVendor] = useState<null | (typeof vendors)[0]>(
    null,
  );
  const [orderDialogOpen, setOrderDialogOpen] = useState(false);
  const [orderInfo, setOrderInfo] = useState<OrderInfo>({
    name: "",
    phone: "",
    email: "",
    notes: "",
    pageUrl: "",
  });
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  // Toast state
  const [toastOpen, setToastOpen] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [iframeUrl, setIframeUrl] = useState("");

  // Listen for iframe navigation updates
  useEffect(() => {
    if (!iframeRef.current) return;
    // Setup polling, since direct access may be blocked by cross-origin policies
    let interval: NodeJS.Timeout | undefined;
    if (iframeVendor) {
      interval = setInterval(() => {
        try {
          if (iframeRef.current?.contentWindow?.location?.href) {
            // Only update if we actually can read location (same-origin only!)
            setIframeUrl(iframeRef.current.contentWindow.location.href);
          }
        } catch (e) {
          // If cross-origin, fallback to vendor.link
          setIframeUrl(iframeRef.current?.src ?? iframeVendor.link);
        }
      }, 800);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [iframeVendor]);

  const handleVendorClick = (vendor: (typeof vendors)[0]) => {
    setIframeVendor(vendor);
    setOrderDialogOpen(false);
    setOrderInfo({
      name: "",
      phone: "",
      email: "",
      notes: "",
      pageUrl: "",
    });
    setOrderSubmitted(false);
    setIframeUrl(vendor.link);
  };

  const handleCloseIframe = () => {
    setIframeVendor(null);
    setOrderDialogOpen(false);
    setOrderSubmitted(false);
    setIframeUrl("");
  };

  // Updated: When clicking "Put Order In", toast instead of opening dialog
  const handleOrderBtn = () => {
    setToastOpen(true);
    setTimeout(() => setToastOpen(false), 2650);
    // Commented out:
    // setOrderDialogOpen(true);
    // setOrderSubmitted(false);
    // setOrderInfo((prev) => ({
    //   ...prev,
    //   name: "",
    //   phone: "",
    //   email: "",
    //   notes: "",
    //   pageUrl: iframeUrl || iframeVendor?.link || "",
    // }));
  };

  const handleOrderChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setOrderInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderSubmitted(true);
  };

  const handleCloseOrderDialog = () => {
    setOrderDialogOpen(false);
    setOrderInfo({
      name: "",
      phone: "",
      email: "",
      notes: "",
      pageUrl: "",
    });
    setOrderSubmitted(false);
  };

  return (
    <div className="relative flex flex-col min-h-screen font-sans bg-black overflow-hidden">
      <Toast
        show={toastOpen}
        message={
          <span>
            <b>Not available yet:</b> The Put Order In feature hasn't been
            programmed yet.
          </span>
        }
      />
      {/* Purple EFFECT BACKDROP OVER BLACK */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 10%, rgba(120,63,255,0.19) 0%, rgba(120,63,255,0.14) 50%, rgba(63,16,116,0.0) 100%)",
          opacity: 0.92,
          mixBlendMode: "lighten",
        }}
      />

      <header className="w-full flex items-center justify-center shadow-md bg-black/90 py-5 px-6 mb-10 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Image
            src="/elevationlogo.png"
            alt="Elevation Logo"
            width={320}
            height={50}
            priority
            className="object-contain drop-shadow-2xl"
            style={{ filter: "brightness(1.36) contrast(1.1)" }}
          />
        </div>
      </header>

      <div className="flex flex-col items-center flex-1 w-full z-10 relative">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-purple-400 via-fuchsia-500 to-yellow-300 mb-8 text-center select-none drop-shadow-xl">
          Our Certified Vendors
        </h1>

        {/* Instruction Label */}
        <div className="mb-6 px-5">
          <div className="inline-block rounded-full bg-gradient-to-r from-purple-700 to-fuchsia-500 px-6 py-3 shadow-lg ring-2 ring-purple-400/30">
            <span className="text-lg md:text-xl font-semibold text-white drop-shadow select-none tracking-wide animate-pulse">
              Tap any card below to view that vendor's website!
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-5xl px-4 pb-12">
          {vendors.map((vendor) => (
            <button
              key={vendor.name}
              onClick={() => handleVendorClick(vendor)}
              className="relative bg-gradient-to-br from-white via-purple-50/70 to-purple-100 rounded-2xl shadow-[0_3px_30px_rgba(120,63,255,0.13),0_1.5px_7px_rgba(136,0,187,0.08)] flex flex-col items-center p-7 min-w-[320px] w-full max-w-md mx-auto hover:shadow-[0_8px_40px_4px_rgba(120,63,255,0.18),0_2px_20px_2px_rgba(215,0,255,0.11)] hover:bg-purple-100/60 transition-all duration-200 cursor-pointer group focus:outline-none focus:ring-4 focus:ring-purple-300 ring-offset-2 ring-offset-black after:content-[''] after:absolute after:inset-0 after:rounded-2xl after:pointer-events-none after:bg-gradient-to-tr after:from-purple-100/50 after:to-white/0"
              tabIndex={0}
              style={{ textDecoration: "none" }}
              type="button"
            >
              <div
                className="relative w-36 h-36 mb-6 shadow-xl rounded-full flex items-center justify-center overflow-hidden border-4 border-purple-200 group-hover:border-fuchsia-400 transition-colors"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(120,63,255,0.14) 0%, rgba(240,222,255,0.32) 100%)",
                }}
              >
                <Image
                  src={vendor.img}
                  alt={`${vendor.name} logo`}
                  fill
                  sizes="(max-width: 768px) 144px, 144px"
                  className="object-contain rounded-full drop-shadow-xl"
                  style={{
                    filter:
                      "drop-shadow(0 8px 22px rgba(120,63,255,0.25)) drop-shadow(0 2px 12px rgba(0,0,0,0.12)) brightness(1.25) contrast(1.04)",
                    background: "white",
                  }}
                  priority={vendor.name === "Hughes Furniture"}
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1 text-center drop-shadow-sm group-hover:text-fuchsia-700 transition-colors">
                {vendor.name}
              </h2>
              <span className="block text-purple-700 group-hover:text-yellow-500 text-base md:text-lg mt-1 font-medium underline decoration-2 underline-offset-4 transition-colors drop-shadow-sm">
                Visit Website
              </span>
            </button>
          ))}
        </div>

        {/* --- IFRAME MODAL SECTION --- */}
        {iframeVendor && (
          <div
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center px-2"
            style={{ backdropFilter: "blur(2px)" }}
          >
            <div className="relative w-full max-w-6xl h-[92vh] bg-white rounded-2xl shadow-2xl flex flex-col items-stretch">
              <button
                type="button"
                className="absolute top-3 right-3 z-20 rounded-full p-2 hover:bg-gray-200 transition"
                onClick={handleCloseIframe}
                aria-label="Close vendor website"
              >
                <svg width={28} height={28} viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7 7l10 10M17 7l-10 10"
                    stroke="black"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
              <div className="flex items-center gap-4 px-6 pt-5 pb-2 shrink-0">
                <Image
                  src={iframeVendor.img}
                  alt={`${iframeVendor.name} logo`}
                  width={48}
                  height={48}
                  className="object-contain rounded-full"
                  style={{
                    background: "white",
                    border: "1.5px solid #a78bfa",
                    boxShadow: "0 3px 12px rgba(120,63,255,.09)",
                  }}
                />
                <span className="text-xl font-semibold text-gray-900">
                  {iframeVendor.name} Checkout
                </span>
              </div>
              <div className="flex-1 relative rounded-b-2xl overflow-hidden">
                <iframe
                  ref={iframeRef}
                  title={`${iframeVendor.name} Shop`}
                  src={iframeVendor.link}
                  style={{
                    border: "none",
                    width: "100%",
                    height: "100%",
                    borderBottomLeftRadius: "1rem",
                    borderBottomRightRadius: "1rem",
                    background: "#fff",
                    minHeight: 0,
                  }}
                  allow="clipboard-write; encrypted-media"
                  // allowFullScreen
                  className="w-full h-full bg-white"
                />
                <div className="absolute bottom-0 left-0 w-full px-6 py-2 bg-gradient-to-t from-white/80 to-white/0 pointer-events-none select-none" />
                {/* --- TOOLBAR FOR PUT ORDER IN --- */}
                <div
                  className="absolute left-1/2 -translate-x-1/2 bottom-0 z-30 w-full max-w-4xl flex flex-col md:flex-row items-center justify-between bg-black/90 border-t border-purple-300/30 py-4 px-7 rounded-b-2xl shadow-xl gap-3 md:gap-0"
                  style={{ backdropFilter: "blur(7px)" }}
                >
                  <span className="text-white text-base md:text-lg font-semibold tracking-wide max-w-[300px] md:max-w-[60%] text-center md:text-left">
                    {iframeVendor.name}: Found something you'd like? Click "Put
                    Order In" to send us your request!
                  </span>
                  <button
                    className="flex-shrink-0 bg-gradient-to-br from-purple-600 to-fuchsia-500 hover:from-fuchsia-700 hover:to-yellow-400 text-white font-bold py-2 px-6 rounded-lg shadow-md transition duration-150 active:scale-95 text-lg mt-2 md:mt-0"
                    onClick={handleOrderBtn}
                  >
                    Put Order In
                  </button>
                </div>
                {/* --- END TOOLBAR --- */}

                {/* --- DIALOG FOR ORDER DETAILS --- */}
                {/* Suppressed dialog: */}
                {/* {orderDialogOpen && (
                  <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 px-2" style={{backdropFilter: "blur(2px)"}}>
                    <div className="relative w-full max-w-md bg-white rounded-xl shadow-2xl flex flex-col items-stretch px-7 py-8">
                      <button
                        type="button"
                        className="absolute top-3 right-3 rounded-full p-2 hover:bg-gray-200 transition z-10"
                        onClick={handleCloseOrderDialog}
                        aria-label="Close order dialog"
                        tabIndex={0}
                      >
                        <svg width={28} height={28} viewBox="0 0 24 24" fill="none">
                          <path d="M7 7l10 10M17 7l-10 10" stroke="black" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </button>
                      {!orderSubmitted ? (
                        <form onSubmit={handleOrderSubmit} className="flex flex-col gap-5">
                          <h2 className="text-2xl font-extrabold text-purple-800 mb-3 text-center uppercase tracking-wide">Put Order In</h2>
                          <label className="flex flex-col gap-1 font-semibold text-gray-800">
                            Name
                            <input
                              type="text"
                              name="name"
                              required
                              className="border border-purple-300 focus:border-fuchsia-400 rounded-md px-3 py-2 focus:ring-2 focus:ring-fuchsia-400 focus:outline-none text-base bg-white placeholder:text-gray-400"
                              value={orderInfo.name}
                              onChange={handleOrderChange}
                              autoComplete="off"
                              placeholder="Full Name"
                            />
                          </label>
                          <label className="flex flex-col gap-1 font-semibold text-gray-800">
                            Phone Number
                            <input
                              type="tel"
                              name="phone"
                              required
                              className="border border-purple-300 focus:border-fuchsia-400 rounded-md px-3 py-2 focus:ring-2 focus:ring-fuchsia-400 focus:outline-none text-base bg-white placeholder:text-gray-400"
                              value={orderInfo.phone}
                              onChange={handleOrderChange}
                              autoComplete="off"
                              placeholder="555-123-4567"
                            />
                          </label>
                          <label className="flex flex-col gap-1 font-semibold text-gray-800">
                            Email
                            <input
                              type="email"
                              name="email"
                              required
                              className="border border-purple-300 focus:border-fuchsia-400 rounded-md px-3 py-2 focus:ring-2 focus:ring-fuchsia-400 focus:outline-none text-base bg-white placeholder:text-gray-400"
                              value={orderInfo.email}
                              onChange={handleOrderChange}
                              autoComplete="off"
                              placeholder="you@email.com"
                            />
                          </label>
                          <label className="flex flex-col gap-1 font-semibold text-gray-800">
                            <div className="flex items-center gap-2">
                              Product URL
                              <span title="The URL you're looking at in the vendor's site." className="text-xs text-gray-400">(captured)</span>
                            </div>
                            <input
                              type="text"
                              name="pageUrl"
                              readOnly
                              className="border border-purple-200 rounded-md px-3 py-2 focus:outline-none bg-gray-100 text-sm text-gray-700 select-all font-mono"
                              value={orderInfo.pageUrl}
                            />
                          </label>
                          <label className="flex flex-col gap-1 font-semibold text-gray-800">
                            Notes <span className="text-xs text-gray-400">(Optional: What item, size, color, etc?)</span>
                            <textarea
                              name="notes"
                              rows={2}
                              className="border border-purple-200 focus:border-fuchsia-300 rounded-md px-3 py-2 resize-none focus:ring-2 focus:ring-fuchsia-300 focus:outline-none text-base bg-white placeholder:text-gray-400"
                              placeholder="Any details to help us locate your product (optional)..."
                              value={orderInfo.notes}
                              onChange={handleOrderChange}
                            />
                          </label>
                          <button
                            type="submit"
                            className="mt-2 bg-gradient-to-br from-purple-700 to-fuchsia-600 hover:from-fuchsia-800 hover:to-yellow-500 text-white font-bold py-2 px-6 rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-fuchsia-300 transition text-lg"
                          >
                            Submit Order Request
                          </button>
                        </form>
                      ) : (
                        <div className="flex flex-col items-center gap-4 py-6">
                          <svg width={56} height={56} viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="12" fill="#A7F3D0"/>
                            <path d="M8 12.5l3 3 5-6" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          <h3 className="text-xl font-semibold text-green-800">Order Submitted!</h3>
                          <p className="text-gray-700 text-center">
                            Thank you! Someone from our team will contact you at the information you provided.
                          </p>
                          <button
                            className="bg-purple-600 hover:bg-fuchsia-500 text-white font-bold px-5 py-2 rounded-md mt-2 transition"
                            onClick={handleCloseOrderDialog}
                          >
                            Close
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )} */}
                {/* --- END DIALOG --- */}
              </div>
            </div>
          </div>
        )}
        {/* --- END IFRAME MODAL SECTION --- */}
      </div>
    </div>
  );
}
