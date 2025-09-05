
import React, { useState } from 'react';

const ContactPage: React.FC = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="max-w-2xl mx-auto text-center py-16">
                 <div className="bg-white p-10 rounded-2xl shadow-xl">
                    <svg className="w-16 h-16 mx-auto text-green-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                    <h1 className="text-3xl font-bold text-gray-800 mt-4">ส่งข้อความสำเร็จ!</h1>
                    <p className="text-lg text-gray-600 mt-2">ขอบคุณสำหรับข้อความของคุณ ครูจะตอบกลับโดยเร็วที่สุด</p>
                    <button onClick={() => setSubmitted(false)} className="mt-6 bg-blue-600 text-white font-semibold px-6 py-2 rounded-full hover:bg-blue-700">ส่งข้อความอีกครั้ง</button>
                 </div>
            </div>
        )
    }

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">ติดต่อครูผู้สอน</h1>
            <div className="bg-white rounded-2xl shadow-xl p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="text-lg font-medium text-gray-700">ชื่อ-สกุล</label>
                        <input type="text" id="name" required className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" />
                    </div>
                    <div>
                        <label htmlFor="email" className="text-lg font-medium text-gray-700">อีเมล</label>
                        <input type="email" id="email" required className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" />
                    </div>
                    <div>
                        <label htmlFor="message" className="text-lg font-medium text-gray-700">ข้อความ</label>
                        <textarea id="message" rows={5} required className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"></textarea>
                    </div>
                    <div className="text-center">
                        <button type="submit" className="bg-blue-600 text-white font-bold py-3 px-10 rounded-full hover:bg-blue-700 transition-transform transform hover:scale-105 shadow-lg">
                            ส่งข้อความ
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ContactPage;
