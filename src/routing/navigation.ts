import { ComponentType } from 'react';
import { HomeIcon, SwatchIcon, BeakerIcon, TrophyIcon, PuzzlePieceIcon, ClipboardDocumentCheckIcon } from '@heroicons/react/24/outline';
import AppRoutes from './routes';

export interface NavigationItem {
  path: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  isAdminOnly?: boolean;
}

export const navigationItems: NavigationItem[] = [
  {
    path: AppRoutes.HOME,
    label: 'Home',
    icon: HomeIcon,
  },
  {
    path: AppRoutes.CHALLENGES,
    label: 'Challenges',
    icon: PuzzlePieceIcon,
    isAdminOnly: true,
  },
  {
    path: AppRoutes.REVIEW_ASSIGNMENTS,
    label: 'Review Assignments',
    icon: ClipboardDocumentCheckIcon,
    isAdminOnly: true,
  },
  {
    path: AppRoutes.MY_ASSIGNMENTS,
    label: 'My Assignments',
    icon: TrophyIcon,
  },
  {
    path: AppRoutes.COLORS,
    label: 'Design System',
    icon: SwatchIcon,
  },
  {
    path: AppRoutes.EXAMPLES,
    label: 'Examples',
    icon: BeakerIcon,
  },
]; 