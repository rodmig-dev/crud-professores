// Funções auxiliares de máscara e utilidades
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export const onlyNumbers = (str = "") => (str || "").replace(/\D/g, "");

export const cpfMask = (value = "") => {
  const v = onlyNumbers(value).slice(0, 11);
  return v
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
};

export const phoneMask = (value = "") => {
  const v = onlyNumbers(value).slice(0, 11);
  if (v.length <= 10) return v.replace(/(\d{2})(\d)/, "($1) $2").replace(/(\d{4})(\d)/, "$1-$2");
  return v.replace(/(\d{2})(\d)/, "($1) $2").replace(/(\d{5})(\d)/, "$1-$2");
};

export const cepMask = (value = "") => {
  const v = onlyNumbers(value).slice(0, 8);
  return v.replace(/(\d{5})(\d)/, "$1-$2");
};
