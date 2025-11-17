export const _isFormatDuration = (str: string): boolean => PATTERN.test(str);

// Pulled from https://rgxdb.com/r/MD2234J
const PATTERN =
  /^(-?)P(?=\d|T\d)(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)([DW]))?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$/;
