import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center py-4">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-400 to-yellow-300">
        Công Cụ Sáng Tạo AI
      </h1>
      <p className="mt-2 text-md sm:text-lg text-slate-300 max-w-2xl mx-auto">
        Sử dụng sức mạnh của AI để tạo ảnh, chuyển đổi định dạng và nhiều hơn nữa.
      </p>
    </header>
  );
};

export default Header;