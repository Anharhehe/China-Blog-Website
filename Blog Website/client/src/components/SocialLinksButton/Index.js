import { ChatBubbleOvalLeftEllipsisIcon, XMarkIcon } from '@heroicons/react/24/solid';
import { FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';
import Link from 'next/link';
import { useState } from 'react';

const SocialLinks = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const phoneNumber = '923216134645'; // Remove '+' and spaces for URL

  const socialLinks = [
    {
      name: 'WhatsApp',
      href: `https://wa.me/${phoneNumber}`,
      icon: <FaWhatsapp className="h-6 w-6 text-green-500" />
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/saboorhkhurshid/',
      icon: <FaInstagram className="h-6 w-6 text-pink-500" />
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/yourpage',
      icon: <FaFacebook className="h-6 w-6 text-blue-600" />
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Menu Container */}
      {menuOpen && (
        <div className="bg-white p-3 rounded-full shadow-2xl flex items-center space-x-3 mb-4 transition-transform transform scale-100 animate-fadeIn">
          {socialLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Go to ${link.name}`}
            >
              <div className="bg-gray-50 p-3 rounded-full hover:bg-gray-100 transition duration-200 ease-in-out shadow-inner">
                {link.icon}
              </div>
            </Link>
          ))}
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="bg-gray-50 p-3 rounded-full hover:bg-gray-100 transition duration-200 ease-in-out shadow-inner"
          >
            <XMarkIcon className="h-6 w-6 text-gray-700" />
          </button>
        </div>
      )}

      {/* Main Toggle Button (hidden when menu is open) */}
      {!menuOpen && (
        <button
          onClick={() => setMenuOpen(true)}
          aria-label="Chat with us"
          className="bg-gradient-to-l from-[#1e2c41] to-[#17d0a5] p-4 px-5 flex items-center space-x-2 rounded-full shadow-xl ring-2 ring-green-300 hover:scale-105 transform transition duration-300 ease-in-out"
        >
          <ChatBubbleOvalLeftEllipsisIcon className="h-7 w-7 text-white drop-shadow" />
          <span className="text-white font-medium">Chat with Us</span>
        </button>
      )}
    </div>
  );
};

export default SocialLinks;
