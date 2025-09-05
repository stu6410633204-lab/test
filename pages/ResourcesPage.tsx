
import React from 'react';

const ResourceCard: React.FC<{ title: string; description: string; buttonText: string; icon: JSX.Element; }> = ({ title, description, buttonText, icon }) => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
    <div className="p-6 flex items-start space-x-4">
      <div className="bg-blue-100 text-blue-600 p-3 rounded-full">
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-1">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <a href="#" className="inline-block bg-blue-600 text-white font-semibold px-5 py-2 rounded-full hover:bg-blue-700 transition-colors">
          {buttonText}
        </a>
      </div>
    </div>
  </div>
);

const ResourcesPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">แหล่งเรียนรู้เพิ่มเติม</h1>
      
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">เอกสารดาวน์โหลด</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <ResourceCard 
            title="ใบงาน: กฎพื้นฐาน"
            description="แบบฝึกหัดทบทวนกฎพื้นฐานของการหาอนุพันธ์และกฎกำลัง"
            buttonText="ดาวน์โหลด PDF"
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>}
          />
          <ResourceCard 
            title="ใบงาน: กฎผลคูณและผลหาร"
            description="โจทย์ประยุกต์สำหรับฝึกฝนการใช้กฎผลคูณและผลหาร"
            buttonText="ดาวน์โหลด PDF"
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>}
          />
           <ResourceCard 
            title="สรุปสูตรอนุพันธ์"
            description="รวมสูตรการหาอนุพันธ์ที่สำคัญทั้งหมดในหน้าเดียว"
            buttonText="ดาวน์โหลดรูปภาพ"
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>}
          />
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">วิดีโอประกอบการสอน</h2>
        <div className="bg-white rounded-xl shadow-lg overflow-hidden p-4">
          <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-lg">
             <div className="flex items-center justify-center h-full">
                <p className="text-gray-500">วิดีโอจะแสดงที่นี่</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourcesPage;
