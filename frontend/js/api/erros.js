const MENSAGENS = {
    "Forbidden": "Você não tem permissão para realizar esta ação.",
    "Not Found": "Recurso não encontrado.",
    "Internal Server Error": "Erro no servidor. Tente novamente mais tarde.",
};

export function traduzirErro(error, status) {
    return MENSAGENS[error?.message] || error?.message || `Erro ${status}`;
}