"use client";

import Image from "next/image";
import Modal from "../common/model";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function GpayQrModal({ open, onClose }: Props) {
  return (
    <Modal open={open} onClose={onClose}>
      <div className="w-full flex justify-center py-4">
        <Image
          src="/qr/upi-qr.png"
          alt="UPI QR for Kalyan Dhara Trust - UCO Bank"
          width={320}
          height={320}
          className="rounded-lg"
          priority
        />
      </div>
    </Modal>
  );
}
