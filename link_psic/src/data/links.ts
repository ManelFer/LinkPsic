import { Instagram, Linkedin, MessageCircle, Globe } from "lucide-react";


const whatsappNumber = "5579991953752";
const whatsappMessage = "Olá! Gostaria de agendar uma consulta.";
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

export const links = [
  {
    title: "Agendar Consulta",
    subtitle: "WhatsApp",
    url: whatsappUrl,
    icon: MessageCircle,
    primary: true,
  },
  {
    title: "Instagram",
    subtitle: "@psilauraferreira",
    url: "https://www.instagram.com/psilauraferreira/",
    icon: Instagram,
  },
  {
    title: "LinkedIn",
    subtitle: "Perfil Profissional",
    url: "https://www.linkedin.com/in/laura-ferreira-271763253",
    icon: Linkedin,
  },
  {
    title: "Website",
    subtitle: "Meu site pessoal",
    url: "https://psic-rho.vercel.app",
    icon: Globe,
  }
];
