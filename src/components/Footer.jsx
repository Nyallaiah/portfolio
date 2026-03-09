import React from 'react';

const Footer = () => {
  return (
    <footer className="border-t border-gray-800 py-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent z-0"></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-2">
          Yallaiah.AI
        </h2>
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Nallapati Yallaiah. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
