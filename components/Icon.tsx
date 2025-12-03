import React from 'react';
import { 
  Brain, 
  TrendingDown, 
  Unlock, 
  Video, 
  Bot, 
  Calendar, 
  Grid, 
  Layers,
  Code,
  Sparkles,
  Zap,
  Box
} from 'lucide-react';

export const IconMap: Record<string, React.FC<any>> = {
  Brain,
  TrendingDown,
  Unlock,
  Video,
  Bot,
  Calendar,
  Grid,
  Layers,
  Code,
  Sparkles,
  Zap,
  Box
};

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export const Icon: React.FC<IconProps> = ({ name, className, size = 20 }) => {
  const IconComponent = IconMap[name];
  return IconComponent ? <IconComponent className={className} size={size} /> : null;
};