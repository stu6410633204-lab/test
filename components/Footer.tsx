import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto py-6 px-4 text-center">
        <p>&copy; {new Date().getFullYear()} ห้องเรียนคณิตศาสตร์ ม.6 ครูธนันชัย | สร้างสรรค์เพื่อการศึกษา</p>
        <p className="text-sm text-gray-400 mt-1">สงวนลิขสิทธิ์</p>
      </div>
    </footer>
  );
};

export default Footer;