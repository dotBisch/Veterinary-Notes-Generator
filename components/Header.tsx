
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center p-4 sm:p-6 border-b border-slate-200">
      <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
        Veterinary Clinical Notes Generator
      </h1>
      <p className="mt-2 text-md sm:text-lg text-slate-600 max-w-2xl mx-auto">
        Generate AI-powered, structured clinical notes for various canine dermatitis conditions. Select a disease, specify the quantity, and get your data instantly.
      </p>
    </header>
  );
};

export default Header;
