"use client";

import Image from "next/image";
import Modal from "../common/model";
import { qrData, upiQrImage } from "@/lib/content";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function GpayQrModal({ open, onClose }: Props) {
  return (
    <Modal open={open} onClose={onClose}>
      <div className="w-full flex justify-center py-4">
        <Image
          src={upiQrImage}
          alt={`UPI QR for ${qrData.HOLDER_NAME} - ${qrData.BANK_NAME}`}
          width={320}
          height={320}
          className="rounded-lg"
          priority
        />
      </div>
    </Modal>
  );
}
