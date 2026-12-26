import { BriefcaseBusiness, BarChart3, Target, GraduationCap, LineChart, Sigma, ClipboardList, Search, Palette, BookOpen, Files } from "lucide-react";
import { additionalServices } from "./additional-services";

const icons = { BriefcaseBusiness, BarChart3, Target, GraduationCap, LineChart, Sigma, ClipboardList, Search, Palette, BookOpen, Files };
export const offerings = additionalServices.map((service, index) => ({
  ...service, icon: icons[service.icon], contactService: service.title,
  label: String(index + 7).padStart(2, "0") + " / " + service.deliverables[0],
}));
