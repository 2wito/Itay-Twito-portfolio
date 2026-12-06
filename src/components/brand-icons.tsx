import { FaWhatsapp, FaSignalMessenger, FaLinkedinIn, FaGithub, FaFacebookF, FaInstagram } from "react-icons/fa6";
import { Mail, Phone } from "lucide-react";
import type { ContactChannel } from "@/data/profile";

export function ChannelIcon({ id, className }: { id: ContactChannel["id"]; className?: string }) {
  const props = { className, "aria-hidden": true } as const;
  switch (id) {
    case "email":
      return <Mail {...props} />;
    case "phone":
      return <Phone {...props} />;
    case "whatsapp":
      return <FaWhatsapp {...props} />;
    case "signal":
      return <FaSignalMessenger {...props} />;
    case "linkedin":
      return <FaLinkedinIn {...props} />;
    case "github":
      return <FaGithub {...props} />;
    case "facebook":
      return <FaFacebookF {...props} />;
    case "instagram":
      return <FaInstagram {...props} />;
  }
}

/** Solid brand background for each channel's logo tile. */
export const channelBg: Record<ContactChannel["id"], string> = {
  email: "#EA4335",
  phone: "#34C759",
  whatsapp: "#25D366",
  signal: "#3A76F0",
  linkedin: "#0A66C2",
  github: "#24292F",
  facebook: "#1877F2",
  instagram: "linear-gradient(45deg, #F58529, #DD2A7B 50%, #8134AF)",
};

/** Brand tint for each channel, used on hover. */
export const channelTint: Record<ContactChannel["id"], string> = {
  email: "#22d3ee",
  phone: "#818cf8",
  whatsapp: "#25d366",
  signal: "#3a76f0",
  linkedin: "#0a66c2",
  github: "#a1a1aa",
  facebook: "#1877f2",
  instagram: "#e1306c",
};
