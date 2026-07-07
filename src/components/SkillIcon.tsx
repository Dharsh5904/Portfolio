import * as Icons from 'lucide-react';
import React from 'react';

interface SkillIconProps {
  name: string;
  className?: string;
}

export function SkillIcon({ name, className = "w-6 h-6" }: SkillIconProps) {
  // Safe mapping of strings to Lucide elements
  let IconComponent: React.ComponentType<any> = Icons.Terminal;

  switch (name) {
    case 'Coffee':
      IconComponent = Icons.Coffee;
      break;
    case 'Code':
      IconComponent = Icons.Code;
      break;
    case 'Terminal':
      IconComponent = Icons.Terminal;
      break;
    case 'FileCode':
      IconComponent = Icons.FileCode;
      break;
    case 'FileHtml':
      IconComponent = Icons.FileJson; // Fallback or standard
      break;
    case 'Palette':
      IconComponent = Icons.Palette;
      break;
    case 'Cpu':
      IconComponent = Icons.Cpu;
      break;
    case 'Server':
      IconComponent = Icons.Server;
      break;
    case 'Database':
      IconComponent = Icons.Database;
      break;
    case 'MessageSquare':
      IconComponent = Icons.MessageSquare;
      break;
    case 'Clock':
      IconComponent = Icons.Clock;
      break;
    case 'Users':
      IconComponent = Icons.Users;
      break;
    case 'GitBranch':
      IconComponent = Icons.GitBranch;
      break;
    case 'Cloud':
      IconComponent = Icons.Cloud;
      break;
    case 'Table':
      IconComponent = Icons.Table;
      break;
    default:
      IconComponent = Icons.Terminal;
  }

  return <IconComponent className={className} />;
}
