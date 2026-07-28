const toNumber = (value) => {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
};

/**
 * Builds Google Charts rows: first column is the domain label (string),
 * remaining columns must be numbers for classic ColumnChart.
 */
export const mapData = (props) => {
  const rows = [];

  if (!props.data?.length) {
    return props.label || [];
  }

  if (props.dualLineChart) {
    props.data.forEach((obj) => {
      rows.push([
        String(obj[props.defaultOpt] ?? ""),
        toNumber(obj[props.opt1]),
        toNumber(obj[props.opt2]),
      ]);
    });
  } else {
    props.data.forEach((obj) => {
      rows.push([String(obj.month ?? ""), toNumber(obj.count)]);
    });
  }

  return (props.label || []).concat(rows);
};
