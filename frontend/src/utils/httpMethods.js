export const METODOS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD']

const ACEITAM_BODY = ['POST', 'PUT', 'PATCH', 'DELETE']
const ESPERAM_BODY = ['POST', 'PUT', 'PATCH']

/** Indica se o método pode enviar body. GET e HEAD não enviam. */
export function aceitaBody(metodo) {
  return ACEITAM_BODY.includes(String(metodo).toUpperCase())
}

/** Indica se o método normalmente precisa de body (usado só para avisar). */
export function esperaBody(metodo) {
  return ESPERAM_BODY.includes(String(metodo).toUpperCase())
}
