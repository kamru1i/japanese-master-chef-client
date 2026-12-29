import { useEffect } from "react";

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} | Japanese Master Chef`
      : "Japanese Master Chef";
  }, [title]);
}
