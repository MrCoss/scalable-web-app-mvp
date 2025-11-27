import "../../styles/globals.css";
import { AuthProvider } from "../context/AuthContext";

export const metadata = {
  title: "Scalable Web App",
  description: "Premium Professional Dashboard"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-gray-50 text-gray-900 antialiased min-h-screen">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
