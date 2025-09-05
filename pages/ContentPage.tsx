
import React, { useState } from 'react';

interface Lesson {
  title: string;
  content: JSX.Element;
}

const lessons: Lesson[] = [
  {
    title: 'กฎพื้นฐานของการหาอนุพันธ์',
    content: (
      <div>
        <p className="mb-4">การหาอนุพันธ์มีกฎพื้นฐานบางข้อที่ช่วยให้เราคำนวณได้ง่ายขึ้น:</p>
        <ul className="list-disc list-inside space-y-2 bg-gray-100 p-4 rounded-lg">
          <li><strong>อนุพันธ์ของค่าคงที่:</strong> ถ้า f(x) = c โดยที่ c เป็นค่าคงที่ แล้ว f'(x) = 0</li>
          <li><strong>การคูณด้วยค่าคงที่:</strong> ถ้า g(x) = c * f(x) แล้ว g'(x) = c * f'(x)</li>
          <li><strong>กฎการบวกและลบ:</strong> (f ± g)'(x) = f'(x) ± g'(x)</li>
        </ul>
      </div>
    ),
  },
  {
    title: 'กฎกำลัง (Power Rule)',
    content: (
      <div>
        <p className="mb-4">เป็นกฎที่ใช้บ่อยที่สุดในการหาอนุพันธ์ของฟังก์ชันพหุนาม:</p>
        <div className="bg-blue-50 border-l-4 border-blue-500 text-blue-800 p-4 rounded-md">
          <p className="font-bold">ถ้า f(x) = x<sup>n</sup> แล้ว f'(x) = n * x<sup>n-1</sup></p>
        </div>
        <p className="mt-4"><strong>ตัวอย่าง:</strong> ถ้า f(x) = x<sup>3</sup>, จะได้ว่า f'(x) = 3 * x<sup>3-1</sup> = 3x<sup>2</sup></p>
      </div>
    ),
  },
  {
    title: 'กฎผลคูณ (Product Rule)',
    content: (
      <div>
        <p className="mb-4">ใช้เมื่อต้องการหาอนุพันธ์ของฟังก์ชันที่อยู่ในรูปผลคูณ:</p>
        <div className="bg-green-50 border-l-4 border-green-500 text-green-800 p-4 rounded-md">
          <p className="font-bold">ถ้า h(x) = f(x)g(x) แล้ว h'(x) = f(x)g'(x) + g(x)f'(x)</p>
          <p className="italic">หรือจำง่ายๆ ว่า: (หน้า ดิฟหลัง) + (หลัง ดิฟหน้า)</p>
        </div>
      </div>
    ),
  },
  {
    title: 'กฎผลหาร (Quotient Rule)',
    content: (
      <div>
        <p className="mb-4">ใช้เมื่อต้องการหาอนุพันธ์ของฟังก์ชันที่อยู่ในรูปผลหาร:</p>
        <div className="bg-yellow-50 border-l-4 border-yellow-500 text-yellow-800 p-4 rounded-md">
          <p className="font-bold">ถ้า h(x) = f(x)/g(x) แล้ว h'(x) = [g(x)f'(x) - f(x)g'(x)] / [g(x)]<sup>2</sup></p>
          <p className="italic">หรือจำง่ายๆ ว่า: (ล่าง ดิฟบน - บน ดิฟล่าง) / (ล่างกำลังสอง)</p>
        </div>
      </div>
    ),
  },
];

const AccordionItem: React.FC<{ lesson: Lesson; isOpen: boolean; onClick: () => void }> = ({ lesson, isOpen, onClick }) => {
    return (
        <div className="border border-gray-200 rounded-lg overflow-hidden mb-3 shadow-sm">
            <button
                onClick={onClick}
                className="w-full flex justify-between items-center p-5 bg-white hover:bg-gray-50 focus:outline-none"
            >
                <h3 className="text-xl font-semibold text-gray-800">{lesson.title}</h3>
                <svg className={`w-6 h-6 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            <div className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                <div className="p-5 bg-gray-50 border-t border-gray-200 text-gray-700 text-lg">
                    {lesson.content}
                </div>
            </div>
        </div>
    );
}


const ContentPage: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="animate-fade-in">
            <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">เนื้อหาบทเรียน: อนุพันธ์</h1>
            <div className="max-w-4xl mx-auto">
                {lessons.map((lesson, index) => (
                    <AccordionItem 
                        key={index}
                        lesson={lesson}
                        isOpen={openIndex === index}
                        onClick={() => handleToggle(index)}
                    />
                ))}
            </div>
        </div>
    );
};

export default ContentPage;
