/** Imagens do salão ficam em /public/imagens/salao; respeita o basePath do GitHub Pages. */
export const img = (name: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/imagens/salao/${name}`;
