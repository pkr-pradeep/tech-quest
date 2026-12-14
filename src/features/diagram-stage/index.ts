/**
 * Public API for the DiagramStage feature module.
 *
 * Inputs:
 * - model: DiagramModel | null (nodes, edges, textAlternative)
 * - loading?: boolean
 * - error?: string | null
 * - compact?: boolean
 *
 * Outputs & Accessibility:
 * - Renders accessible role="img" diagram with screen-reader textAlternative.
 * - Fails visibly with a Banner if schema validation fails.
 */
export { DiagramStage, type DiagramStageProps } from './components/DiagramStage';
export {
  validateDiagramModel,
  type DiagramEdge,
  type DiagramField,
  type DiagramModel,
  type DiagramNode,
  type DiagramNodeKind,
  type DiagramStatusTone,
  type ValidationResult,
} from './model/types';
