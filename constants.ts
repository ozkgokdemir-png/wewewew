// Fix: Provide full implementation for the constants module.
import { DesignStyle, WallColor } from './types';

export const DESIGN_STYLES: DesignStyle[] = [
  { id: 'minimalist', label: 'Minimalist', prompt: 'a minimalist, clean, and spacious room interior design with neutral colors and simple furniture.' },
  { id: 'modern', label: 'Modern', prompt: 'a modern room interior design with clean lines, a simple color palette, and natural materials.' },
  { id: 'bohemian', label: 'Bohemian', prompt: 'a bohemian style room, full of rich patterns, textures, and vibrant colors. Lots of plants and eclectic decor.' },
  { id: 'industrial', label: 'Industrial', prompt: 'an industrial style room with exposed brick, metal accents, and a raw, unfinished feel.' },
  { id: 'scandinavian', label: 'Scandinavian', prompt: 'a scandinavian interior design, featuring simplicity, minimalism, and functionality with a cozy feel.' },
  { id: 'coastal', label: 'Coastal', prompt: 'a coastal or beach house style room with light colors, natural light, and nautical-themed decor.' },
];

export const WALL_COLORS: WallColor[] = [
  { name: 'Serene White', hex: '#F5F5F5' },
  { name: 'Light Beige', hex: '#F5DEB3' },
  { name: 'Misty Gray', hex: '#D3D3D3' },
  { name: 'Sage Green', hex: '#B2AC88' },
  { name: 'Dusty Blue', hex: '#A2B5CD' },
  { name: 'Warm Taupe', hex: '#BC987E' },
];
