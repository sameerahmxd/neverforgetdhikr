// Strip marks only in the search index. Keep display strings intact.
export function searchKey(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[ٱ]/g, "ا")
    .replace(/[\p{M}ـ\sʿʾ’'‘.-]/gu, "");
}
