import React from 'react';
import {
  FileText,
  Sparkles,
  Hash,
  Type,
  AlignRight,
  Link2,
  Files,
  Scissors,
  ImagePlus,
  Receipt,
  Minimize2,
  RefreshCw,
  Maximize2,
  Palette,
  Calendar,
  Percent,
  Coins,
  QrCode,
  Braces,
  Binary,
  KeyRound,
  Shield,
  Box,
} from 'lucide-react';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  linkedin: FileText,
  tashkeel: Sparkles,
  numerals: Hash,
  fixer: AlignRight,
  counter: Type,
  slug: Link2,
  pdfMerge: Files,
  pdfSplit: Scissors,
  imgToPdf: ImagePlus,
  invoice: Receipt,
  compress: Minimize2,
  convert: RefreshCw,
  resize: Maximize2,
  palette: Palette,
  calendar: Calendar,
  vat: Percent,
  zakat: Coins,
  qr: QrCode,
  json: Braces,
  base64: Binary,
  password: KeyRound,
  hash: Shield,
};

export const ToolIcon: React.FC<{ name: string; className?: string }> = ({ name, className }) => {
  const Icon = ICONS[name] || Box;
  return <Icon className={className || 'h-5 w-5'} />;
};
