import Image from "next/image";

interface TeamMemberProps {
  name: string;
  role: string;
  image?: string | null;
}

export function TeamMember({ name, role, image }: TeamMemberProps) {
  return (
    <div className="text-center flex flex-col items-center justify-end">
      {/* Profile Image */}
      <div className="mb-4 relative h-32 w-32 rounded-full overflow-hidden">
        <Image
          src={image || "/members/userIcons.jpg"}
          alt={name}
          fill
          className="object-cover"
        />
      </div>

      <h3 className="text-lg font-bold">{name}</h3>
      <p className="text-sm text-[#3eb249] font-semibold">{role}</p>
    </div>
  );
}
