import { Laptop, Monitor, Cpu, Keyboard, Smartphone, Router, Gamepad2, Grid2X2, BatteryCharging, Camera, Server, Printer, Watch, AudioLines, Cctv, Microwave, PanelsTopLeft } from 'lucide-react';

const icons = { laptop: Laptop, desktop: Monitor, components: Cpu, accessories: Keyboard,
  'phone-tablet': Smartphone, monitor: Monitor, networking: Router, gaming: Gamepad2,
  power: BatteryCharging, cameras: Camera, servers: Server, audio: AudioLines,
  'office-equipment': Printer, gadgets: Watch, security: Cctv, appliances: Microwave, software: PanelsTopLeft };
export default function CategoryIcon({ slug, size = 25 }) {
  const Icon = icons[slug] || Grid2X2;
  return <Icon size={size} strokeWidth={1.7} />;
}
