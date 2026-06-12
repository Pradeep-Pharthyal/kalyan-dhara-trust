import { DonationFormData } from "@/app/types/donation";

type DonationFormProps = {
  formData: DonationFormData;
  onChange: (field: keyof DonationFormData, value: string) => void;
};

const DonationForm = ({ formData, onChange }: DonationFormProps) => {
  return (
    <>
      {/* Personal Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Personal Information</h3>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            required
            placeholder="Full Name"
            value={formData.fullName}
            onChange={(e) => onChange("fullName", e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3eb249]"
          />

          <input
            type="email"
            required
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) => onChange("email", e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3eb249]"
          />

          <input
            type="tel"
            required
            placeholder="Phone Number"
            value={formData.phone}
            onChange={(e) => onChange("phone", e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3eb249]"
          />

          <input
            type="text"
            placeholder="PAN Card Number (for 80G receipt)"
            value={formData.pan || ""}
            onChange={(e) => onChange("pan", e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3eb249]"
          />
        </div>
      </div>

      {/* Address */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Address</h3>
        <textarea
          rows={4}
          placeholder="Enter full address.."
          value={formData.address}
          onChange={(e) => onChange("address", e.target.value)}
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3eb249]"
        />
      </div>

      {/* Cause */}
      <div className="space-y-2">
        <label className="text-sm font-semibold block">Cause</label>
        <select
          required
          value={formData.cause}
          onChange={(e) => onChange("cause", e.target.value)}
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3eb249]"
        >
          <option value="">Select a cause</option>
          <option>Education Support</option>
          <option>Healthcare Services</option>
          <option>Animal Rahat</option>
          {/* <option>Women Empowerment</option>
          <option>Community Development</option>
          <option>Child Welfare</option>
          <option>Environment</option>
          <option>General Fund</option> */}
          <option>Other</option>
        </select>
      </div>

      {/* Dedication */}
      <div className="space-y-2">
        <label className="text-sm font-semibold block">
          Dedication Message (Optional)
        </label>
        <textarea
          rows={4}
          placeholder="Dedicate this donation to someone special"
          value={formData.dedication || ""}
          onChange={(e) => onChange("dedication", e.target.value)}
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3eb249]"
        />
      </div>
    </>
  );
};

export default DonationForm;
