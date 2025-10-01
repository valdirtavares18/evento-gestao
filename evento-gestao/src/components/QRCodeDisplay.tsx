"use client";
import { QRCode } from "react-qrcode-logo";

export default function QRCodeDisplay({ value }: { value: string }) {
  return (
    <div className="flex flex-col items-center">
      <QRCode value={value} size={180} />
      <span className="mt-2 text-xs text-gray-500 break-all">{value}</span>
    </div>
  );
}