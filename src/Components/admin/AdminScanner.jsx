// src/components/admin/AdminScanner.jsx
import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

const AdminScanner = () => {
  // FIXED: https:// zaroori hai taaki scanner isko direct website URL ki tarah open kare
  const appLink = "https://visitor-dun.vercel.app"; 

  const downloadQRCode = () => {
    const svg = document.getElementById("qr-gen");
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      
      const downloadLink = document.createElement("a");
      downloadLink.href = pngFile;
      downloadLink.download = "visitor-gate-qr.png";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    };
    
    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center w-full max-w-sm mx-auto">
      <h3 className="text-lg font-bold text-gray-800 mb-1 text-center">
        Gate Pass QR Code
      </h3>
      <p className="text-xs text-gray-500 mb-4 text-center">
        Is QR Code ko download karke print nikaalein aur entry gate par lagayein.
      </p>

      {/* QR Code Canvas */}
      <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-4">
        <QRCodeSVG 
          id="qr-gen"
          value={appLink} 
          size={180}
          bgColor={"#ffffff"}
          fgColor={"#000000"}
          level={"H"}
          includeMargin={true}
        />
      </div>

      {/* Download Button */}
      <button 
        onClick={downloadQRCode}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-xl transition duration-200 shadow-sm text-sm"
      >
        Download QR Image
      </button>

      <a 
        href={appLink} 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-xs text-indigo-500 hover:underline mt-3 break-all text-center"
      >
        Target: {appLink}
      </a>
    </div>
  );
};

export default AdminScanner;