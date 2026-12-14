export type DiagramNodeKind = 'chip' | 'card' | 'bucket' | 'queue';

export type DiagramStatusTone = 'neutral' | 'position' | 'success' | 'error';

export interface DiagramField {
  label: string;
  value: string;
  changed?: boolean;
}

export interface DiagramNode {
  id: string;
  kind: DiagramNodeKind;
  title: string;
  subtitle?: string;
  /** Position in 0..100 normalized stage coordinates */
  x: number;
  y: number;
  width?: number;
  height?: number;
  tone?: DiagramStatusTone;
  statusLabel?: string;
  fields?: DiagramField[];
  changed?: boolean;
}

export interface DiagramEdge {
  id: string;
  fromId: string;
  toId: string;
  label?: string;
  tone?: DiagramStatusTone;
}

export interface DiagramModel {
  id: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  textAlternative: string;
}

export interface ValidationResult<T> {
  ok: boolean;
  data?: T;
  errors: string[];
}

export function validateDiagramModel(input: unknown): ValidationResult<DiagramModel> {
  const errors: string[] = [];
  if (!input || typeof input !== 'object') {
    return { ok: false, errors: ['Diagram model must be an object.'] };
  }
  const obj = input as Partial<DiagramModel>;
  if (typeof obj.id !== 'string' || !obj.id.trim()) {
    errors.push('Diagram model requires a non-empty id.');
  }
  if (typeof obj.textAlternative !== 'string' || !obj.textAlternative.trim()) {
    errors.push('Diagram model requires a non-empty textAlternative for accessibility.');
  }
  if (!Array.isArray(obj.nodes)) {
    errors.push('Diagram model requires a nodes array.');
  } else {
    obj.nodes.forEach((node, idx) => {
      if (!node || typeof node.id !== 'string' || typeof node.title !== 'string') {
        errors.push(`Diagram node at index ${idx} is missing id or title.`);
      }
      if (typeof node.x !== 'number' || typeof node.y !== 'number') {
        errors.push(`Diagram node "${node?.id ?? idx}" requires numeric x/y coordinates.`);
      }
    });
  }
  if (!Array.isArray(obj.edges)) {
    errors.push('Diagram model requires an edges array.');
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }
  return { ok: true, data: obj as DiagramModel, errors: [] };
}
