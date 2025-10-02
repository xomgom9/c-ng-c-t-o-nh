import React, { useState, useRef, useEffect } from 'react';

// Declare FFmpeg as a global variable to avoid TypeScript errors
declare global {
  interface Window {
    FFmpeg: any;
  }
}

const Converter: React.FC = () => {
  const [isReady, setIsReady] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [mp3Url, setMp3Url] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const ffmpegRef = useRef<any>(null);

  useEffect(() => {
    const loadFFmpeg = async () => {
      try {
        if (window.FFmpeg && !ffmpegRef.current) {
          const { createFFmpeg, fetchFile } = window.FFmpeg;
          const ffmpeg = createFFmpeg({
            log: true,
            // By removing the corePath, ffmpeg.js will automatically load the core
            // from the same origin, which is now consistent thanks to the version update in index.html
          });
          ffmpeg.setProgress(({ ratio }: { ratio: number }) => {
            // ratio can be Infinity, so we cap it at 1
            setProgress(Math.round(Math.min(ratio, 1) * 100));
          });
          await ffmpeg.load();
          ffmpegRef.current = { ffmpeg, fetchFile };
          setIsReady(true);
        }
      } catch (err) {
        console.error("Failed to load FFmpeg:", err);
        setError("Không thể tải bộ chuyển đổi. Vui lòng làm mới trang.");
      }
    };
    loadFFmpeg();
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type !== 'video/mp4') {
        setError('Vui lòng chỉ chọn file có định dạng .mp4');
        setSelectedFile(null);
        return;
      }
      setSelectedFile(file);
      setMp3Url(null);
      setError(null);
    }
  };

  const handleConvert = async () => {
    if (!selectedFile || !ffmpegRef.current) return;

    setIsConverting(true);
    setError(null);
    setMp3Url(null);
    setProgress(0);

    const { ffmpeg, fetchFile } = ffmpegRef.current;
    const inputFileName = selectedFile.name;
    const outputFileName = `${inputFileName.replace(/\.[^/.]+$/, "")}.mp3`;

    try {
      ffmpeg.FS('writeFile', inputFileName, await fetchFile(selectedFile));
      // Standard arguments for converting to MP3
      await ffmpeg.run('-i', inputFileName, '-q:a', '0', '-map', 'a', outputFileName);
      const data = ffmpeg.FS('readFile', outputFileName);
      const url = URL.createObjectURL(new Blob([data.buffer], { type: 'audio/mpeg' }));
      setMp3Url(url);
      ffmpeg.FS('unlink', inputFileName);
      ffmpeg.FS('unlink', outputFileName);
    } catch (err) {
      console.error("Conversion error:", err);
      setError("Đã xảy ra lỗi trong quá trình chuyển đổi. File có thể bị lỗi hoặc không chứa âm thanh.");
    } finally {
      setIsConverting(false);
      setProgress(0);
    }
  };
  
  const renderContent = () => {
     if (!isReady && !error) {
        return (
            <div className="flex flex-col items-center justify-center text-center text-slate-300 p-8">
                <svg className="animate-spin h-10 w-10 text-yellow-500 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="font-semibold text-lg">Đang khởi tạo bộ chuyển đổi...</p>
                <p className="text-sm">Việc này có thể mất một chút thời gian, vui lòng chờ nhé!</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center gap-6 p-8 bg-slate-800/50 rounded-lg border-2 border-dashed border-slate-600 transition-all duration-300">
            <h2 className="text-2xl font-bold text-yellow-400">Tách Âm Thanh từ Video</h2>
            <p className="text-slate-300 text-center max-w-md">Chọn một file video MP4 từ máy tính của bạn để trích xuất âm thanh và lưu dưới dạng file MP3.</p>
            
            {error && <p className="text-center text-red-400 bg-red-900/50 p-3 rounded-lg">{error}</p>}

            <input
                type="file"
                id="file-upload"
                accept="video/mp4"
                onChange={handleFileChange}
                className="hidden"
                disabled={isConverting}
            />
            <label
                htmlFor="file-upload"
                className={`w-full max-w-sm text-center cursor-pointer bg-slate-700 text-white font-bold py-3 px-4 rounded-lg hover:bg-slate-600 transition-all duration-300 flex items-center justify-center gap-2 ${isConverting ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                {selectedFile ? selectedFile.name : 'Chọn File MP4'}
            </label>

            {selectedFile && (
                <button
                    onClick={handleConvert}
                    disabled={isConverting || !selectedFile}
                    className="w-full max-w-sm flex justify-center items-center gap-2 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold py-3 px-4 rounded-lg hover:from-orange-600 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                    {isConverting ? 'Đang chuyển đổi...' : 'Bắt đầu chuyển đổi'}
                </button>
            )}

            {isConverting && (
                <div className="w-full max-w-sm">
                    <div className="w-full bg-slate-700 rounded-full h-2.5">
                        <div className="bg-yellow-500 h-2.5 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
                    </div>
                    <p className="text-center text-sm mt-2">{progress}%</p>
                </div>
            )}
            
            {mp3Url && (
                <div className="w-full max-w-sm flex flex-col items-center gap-4 p-4 bg-green-900/50 border border-green-500 rounded-lg animate-fade-in">
                    <p className="font-bold text-green-300">Chuyển đổi thành công!</p>
                    <audio controls src={mp3Url} className="w-full" />
                    <a
                        href={mp3Url}
                        download={`${selectedFile?.name.replace(/\.[^/.]+$/, "")}.mp3`}
                        className="w-full text-center bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors duration-300 flex items-center justify-center gap-2"
                    >
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                        Tải File MP3
                    </a>
                     <style>{`.animate-fade-in { animation: fadeIn 0.5s forwards; } @keyframes fadeIn { to { opacity: 1; } }`}</style>
                </div>
            )}
        </div>
    )
  }

  return (
    <div className="w-full">
      {renderContent()}
    </div>
  );
};

export default Converter;
