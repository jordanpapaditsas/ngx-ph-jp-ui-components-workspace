export interface PhToolbarItem {
  id: number;
  icon: string;
  label?: string;
  visible: boolean;
  position: PhToolbarItemPosition;
  onItemClick: (event: MouseEvent) => void;
}

export type PhToolbarItemPosition = 'before' | 'after';
