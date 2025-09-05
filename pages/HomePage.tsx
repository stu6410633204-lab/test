import React from 'react';

const TeacherIllustration = () => (
  <div className="relative w-full max-w-lg mx-auto">
    <div className="absolute -inset-2 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full blur-xl opacity-60"></div>
    <div className="relative bg-white p-4 rounded-full shadow-2xl">
      <img src="/user_image.jpeg" alt="คุณครู" className="rounded-full aspect-square object-cover" />
    </div>
  </div>
);


const HomePage: React.FC = () => {
  return (
    <div className="text-center animate-fade-in-down">
      <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="md:text-left">
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
                ยินดีต้อนรับสู่
                </h1>
                <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-6">
                บทเรียนเรื่องอนุพันธ์เบื้องต้น
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                สวัสดีนักเรียนทุกคน! ขอต้อนรับเข้าสู่ห้องเรียนคณิตศาสตร์ ม.6 ในบทเรียนนี้ เราจะมาสำรวจโลกของแคลคูลัสที่น่าตื่นเต้น โดยเริ่มจาก "อนุพันธ์" ซึ่งเป็นเครื่องมือสำคัญในการทำความเข้าใจการเปลี่ยนแปลง เตรียมตัวให้พร้อมแล้วมาสนุกกับการเรียนรู้กันเถอะ!
                </p>
                <button className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-transform transform hover:scale-105 shadow-lg">
                เริ่มเรียนกันเลย!
                </button>
            </div>
            <div className="mt-8 md:mt-0">
                <TeacherIllustration />
            </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;