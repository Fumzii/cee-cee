import "../styles/globals.css";

export const metadata = {
  title: "Cee Cee ❤️",
  description: "Will you be my Valentine?"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
