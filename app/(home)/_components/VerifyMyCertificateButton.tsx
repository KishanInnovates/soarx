"use client";

import React, { useEffect, useRef, useState } from "react";
import { Html5Qrcode, Html5QrcodeScannerState } from "html5-qrcode";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const VerifyMyCertificateButton: React.FC = () => {
  const [scanning, setScanning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [manualInput, setManualInput] = useState("");
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const scanHandledRef = useRef(false);
  const qrRegionId = "qr-reader";

  useEffect(() => {
    if (scanning && !scannerRef.current) {
      startScanner();
    }

    return () => {
      stopScanner();
    };
  }, [scanning]);

  const startScanner = async () => {
    setLoading(true);
    scanHandledRef.current = false; // Reset before starting new scan session
    try {
      const devices = await Html5Qrcode.getCameras();
      if (!devices || devices.length === 0) {
        toast.error("❌ No camera found.");
        setScanning(false);
        return;
      }

      scannerRef.current = new Html5Qrcode(qrRegionId);
      await scannerRef.current.start(
        { deviceId: { exact: devices[0].id } },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decodedText: string) => {
          if (scanHandledRef.current) return; // Prevent multiple scans
          scanHandledRef.current = true;

          const idMatch = decodedText.match(/\/v\/([a-zA-Z0-9-_]+)/);
          if (idMatch?.[1]) {
            setManualInput(idMatch[1]);
            toast.success("✅ QR Code Scanned!");
            toast.info("📋 ID filled. Click 'Verify' to continue.");
          } else {
            toast.error("❌ Invalid QR Code format.");
          }
        },
        (errorMessage) => {
          console.warn("⚠️ QR Scan Error:", errorMessage);
        }
      );
    } catch (err) {
      console.error("❌ Error starting scanner:", err);
      toast.error("❌ Failed to open camera.");
      setScanning(false);
    } finally {
      setLoading(false);
    }
  };

  const stopScanner = async () => {
    if (scannerRef.current) {
      try {
        const state = scannerRef.current.getState?.();
        if (state === Html5QrcodeScannerState.SCANNING) {
          await scannerRef.current.stop();
        }
        await scannerRef.current.clear();
      } catch (err) {
        console.error("⚠️ Error stopping scanner:", err);
      } finally {
        scannerRef.current = null;
        setScanning(false);
        setLoading(false);
        scanHandledRef.current = false;
      }
    }
  };

  const triggerRedirect = (value: string) => {
    const input = value.trim();
    if (!input) {
      toast.error("❌ Certificate ID is empty");
      return;
    }

    toast.success("🔍 Verifying...");
    const certificateLink = `https://verification.givemycertificate.com/v/${input}`;

    setTimeout(() => {
      window.location.href = certificateLink;
    }, 1000);
  };

  const handleManualVerify = () => {
    triggerRedirect(manualInput);
  };

  return (
    <>
      <button onClick={() => setScanning(true)} className="signInbut">
        <span className="text-xl">Verify Certificate</span>
      </button>

      {scanning && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
          <div className="bg-white p-4 rounded-lg shadow-lg w-[90%] max-w-md flex flex-col items-center">
            <h2 className="text-xl font-bold mb-2 text-gray-700">
              {loading ? "Opening Camera..." : "Scan QR Code"}
            </h2>

            <div id={qrRegionId} className="w-full min-h-[250px]" />

            {loading && (
              <div className="flex justify-center items-center mt-4">
                <div className="w-10 h-10 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}

            <p className="text-xl font-bold mb-2 text-gray-700 mt-4">
              Or Enter Credential ID
            </p>
            <p className="mt-1 text-sm text-gray-400 text-left w-full">
              https://verification.givemycertificate.com/v/
            </p>

            <input
              className="w-full mt-1 text-black p-2 bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
              type="text"
              value={manualInput}
              onChange={(e) => setManualInput(e.target.value)}
              placeholder="Enter certificate ID here"
            />

            <div className="flex gap-4 mt-4 w-full justify-end">
              <button
                onClick={stopScanner}
                disabled={loading}
                className={`px-4 py-2 rounded text-white ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-red-500 hover:bg-red-600"
                }`}
              >
                Cancel
              </button>

              <button
                onClick={handleManualVerify}
                disabled={!manualInput.trim()}
                className={`px-4 py-2 rounded text-white ${
                  manualInput.trim()
                    ? "bg-green-500 hover:bg-green-600"
                    : "bg-gray-300 cursor-not-allowed"
                }`}
              >
                Verify
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VerifyMyCertificateButton;
