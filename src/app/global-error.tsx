"use client";

import { useEffect } from "react";

/**
 * Глобальный error boundary. Срабатывает, когда падает сам корневой layout —
 * поэтому обязан рендерить собственные <html>/<body>. Стили инлайновые: глобальный
 * CSS на этом уровне может быть недоступен, но белого экрана быть не должно.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="ru">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, -apple-system, sans-serif",
          background: "#fafafa",
          color: "#0a0a0a",
        }}
      >
        <div style={{ maxWidth: "28rem", padding: "24px", textAlign: "center" }}>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 600, margin: "0 0 0.5rem" }}>
            Критическая ошибка
          </h1>
          <p style={{ color: "#666", margin: "0 0 1.5rem", lineHeight: 1.5 }}>
            Приложение столкнулось с непредвиденной ошибкой. Перезагрузите страницу.
          </p>
          <button
            onClick={reset}
            style={{
              cursor: "pointer",
              borderRadius: "8px",
              border: "none",
              background: "#0a0a0a",
              color: "#fff",
              padding: "10px 20px",
              fontSize: "0.875rem",
              fontWeight: 500,
            }}
          >
            Перезагрузить
          </button>
        </div>
      </body>
    </html>
  );
}
