export const metadata = {
  title: "Murphy’s Bar and Grill",
  description: "Murphy’s home page reimplemented with Next.js and React-Bootstrap",
};

import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
