import React from "react";

function Footer() {
  return (
    <footer className="relative py-4 bg-black overflow-hidden">

      {/* Soft radial background glow */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 left-10 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 right-10 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full"></div>
      </div>

      {/* Glassmorphic Container */}
      <div className="relative full mx-auto px-6">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-10 sm:p-14 shadow-[0_0_40px_rgba(255,255,255,0.1)]">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

            {/* About */}
            <div>
              <h3 className="text-white text-xl font-semibold mb-4">
                About Us
              </h3>
              <p className="text-gray-200/80 leading-relaxed">
                Music School is a premier institution dedicated to teaching the
                art and science of music. We nurture talent from the ground up
                and build a vibrant community of musicians.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white text-xl font-semibold mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2 text-gray-300/80">
                <li className="hover:text-white transition">Home</li>
                <li className="hover:text-white transition">About</li>
                <li className="hover:text-white transition">Courses</li>
                <li className="hover:text-white transition">Contact</li>
              </ul>
            </div>

            {/* Follow */}
            <div>
              <h3 className="text-white text-xl font-semibold mb-4">
                Follow Us
              </h3>
              <ul className="space-y-2 text-gray-300/80">
                <li className="hover:text-white transition">Facebook</li>
                <li className="hover:text-white transition">Twitter</li>
                <li className="hover:text-white transition">Instagram</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-white text-xl font-semibold mb-4">
                Contact Us
              </h3>
              <p className="text-gray-300/80">New Delhi, India</p>
              <p className="text-gray-300/80">Delhi 110001</p>

              <p className="mt-3">
                <span className="text-gray-300/80">Email: </span>
                <span className="hover:text-white transition cursor-pointer">
                  info@musicschool.com
                </span>
              </p>

              <p className="mt-2">
                <span className="text-gray-300/80">Phone: </span>
                <span className="hover:text-white transition cursor-pointer">
                  (123) 456-7890
                </span>
              </p>
            </div>

          </div>
        </div>

        {/* Bottom line */}
        <p className="text-center text-gray-400/70 text-sm mt-4">
          © {new Date().getFullYear()} Music School. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
