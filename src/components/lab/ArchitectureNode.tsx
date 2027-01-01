import type { LucideIcon } from "lucide-react";

export type ArchitectureNodeData = {
  id: string;
  label: string;
  shortLabel: string;
  responsibility: string;
  communication: string;
  example: string;
  icon: LucideIcon;
};

type ArchitectureNodeProps = {
  node: ArchitectureNodeData;
  selected: boolean;
  onSelect: (id: string) => void;
  index: number;
};

export function ArchitectureNode({ node, selected, onSelect, index }: ArchitectureNodeProps) {
  const Icon = node.icon;
  return <button className={`architecture-node ${selected ? "is-selected" : ""}`} type="button" aria-pressed={selected} onClick={() => onSelect(node.id)}>
    <span className="architecture-node-index">0{index + 1}</span>
    <span className="architecture-node-icon"><Icon size={16} strokeWidth={1.7} /></span>
    <span className="architecture-node-copy"><strong>{node.shortLabel}</strong><small>{node.label}</small></span>
    <span className="architecture-node-indicator" aria-hidden="true" />
  </button>;
}
