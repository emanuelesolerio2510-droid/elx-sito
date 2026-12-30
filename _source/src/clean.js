// characters that only code needs, dropped as they are typed. Display is already safe (React escapes); this keeps them out of emails too
export const clean = (s) => s.replace(/[<>{}[\]\\`;=|]/g, '');
