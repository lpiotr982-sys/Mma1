export const metadata = {
  title: "Piotr Lewandowski | BJJ & ADCC Coach Galway",
  description:
    "Elite ADCC & No-Gi BJJ coach in Galway, Ireland. Train smarter. Fight better. Win more.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif", background: "#000", color: "#fff" }}>
        {children}
      </body>
    </html>
  );
}
