import QRCode from "qrcode";

export async function generateUpiQr(upiUrl: string) {
  return QRCode.toDataURL(upiUrl);
}
