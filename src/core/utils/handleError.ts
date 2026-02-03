export function handleError(error: any): Error {
  if (error.response) {
    return new Error(
      error.response.data.message || "Erro no servidor"
    );
  } else if (error.request) {
    return new Error(
      "Erro de rede. Por favor, tente novamente mais tarde."
    );
  } else {
    return new Error(
      error.message || "Ocorreu um erro inesperado"
    );
  }
}
