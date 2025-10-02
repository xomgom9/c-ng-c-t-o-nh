
import React from 'react';

interface ImageDisplayProps {
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

const Spinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center text-center text-slate-300">
        <svg className="animate-spin h-10 w-10 text-yellow-500 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="font-semibold text-lg">Đang tạo ảnh, vui lòng chờ...</p>
        <p className="text-sm">Điều kỳ diệu cần có thời gian!</p>
    </div>
);

const Placeholder: React.FC = () => (
    <div className="flex flex-col items-center justify-center text-center text-slate-400">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <h3 className="font-bold text-xl text-slate-300">Kết quả sẽ hiện ở đây</h3>
        <p className="mt-1">Mô tả bức ảnh Trung Thu trong mơ của bạn và nhấn nút tạo ảnh nhé!</p>
    </div>
);


const ImageDisplay: React.FC<ImageDisplayProps> = ({ imageUrl, isLoading, error }) => {
  return (
    <div className="w-full aspect-square bg-slate-800/50 border-2 border-dashed border-slate-600 rounded-xl flex items-center justify-center p-4 relative overflow-hidden transition-all duration-300">
      {isLoading && <Spinner />}
      {error && !isLoading && (
        <div className="text-center text-red-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          <p className="font-semibold">{error}</p>
        </div>
      )}
      {!isLoading && !error && !imageUrl && <Placeholder />}
      {imageUrl && (
        <>
            <img 
                src={imageUrl} 
                alt="Ảnh được tạo bởi AI" 
                className="w-full h-full object-cover rounded-lg transition-opacity duration-500 ease-in-out opacity-0 animate-fade-in"
                onLoad={(e) => (e.currentTarget.style.opacity = '1')}
            />
             <a
                href={imageUrl}
                download={`anh-trung-thu-${Date.now()}.jpg`}
                className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-sm text-white font-bold py-2 px-4 rounded-lg hover:bg-white/30 transition-all duration-300 flex items-center gap-2"
                >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Tải xuống
            </a>
            <style>{`.animate-fade-in { animation: fadeIn 0.5s forwards; } @keyframes fadeIn { to { opacity: 1; } }`}</style>
        </>
      )}
    </div>
  );
};

export default ImageDisplay;
