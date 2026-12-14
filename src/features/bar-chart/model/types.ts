export interface BarChartDatum {
  label: string;
  value: number;
}

export function findBusiestIndex(data: BarChartDatum[]): number {
  let maxVal = 0;
  let maxIdx = -1;
  data.forEach((item, idx) => {
    if (item.value > maxVal) {
      maxVal = item.value;
      maxIdx = idx;
    }
  });
  return maxIdx;
}
