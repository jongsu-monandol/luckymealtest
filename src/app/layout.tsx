import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "개발의신 - AI 개발 챗봇",
  description:
    "소프트웨어 개발에 관한 모든 질문에 답변하는 AI 챗봇입니다. 코드, 아키텍처, 디버깅 등 개발 전반을 도와드립니다.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="font-[Pretendard_Variable] bg-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
