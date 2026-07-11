import {
  Code2,
  Bot,
  Database,
  Workflow,
  Cpu,
  HardDrive,
  ShieldCheck,
  Server,
  type LucideIcon,
} from "lucide-react";

export const serviceIcons: Record<string, LucideIcon> = {
  "software-development": Code2,
  "ai-agentic-ai": Bot,
  "data-engineering": Database,
  devops: Workflow,
  mlops: Cpu,
  "storage-engineering": HardDrive,
  "cloud-cybersecurity": ShieldCheck,
  "system-administration": Server,
};
