export const generateCheckConstraint = (
  enumObj: object,
  columnName: string,
): string => {
  const values = Object.values(enumObj)
    .map((v) => `'${v}'`)
    .join(', ');
  return `${columnName} IN (${values})`;
};
