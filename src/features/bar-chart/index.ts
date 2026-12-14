/**
 * Public API for the BarChart feature module.
 *
 * Inputs:
 * - title: string
 * - data: BarChartDatum[] (7 labelled counts)
 * - summaryText: string (text alternative and visible summary)
 * - loading?, error?, emptyMessage?
 */
export { BarChart, type BarChartProps } from './components/BarChart';
export { findBusiestIndex, type BarChartDatum } from './model/types';
