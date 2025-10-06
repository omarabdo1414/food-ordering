// Redux Provider
import ReduxProvider from "@/providers/ReduxProvider";


// Components
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Languages } from "@/constants/enums";

export async function generateStaticParams() {
    return [{local: Languages.ARABIC}, {local: Languages.ENGLISH}];
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ReduxProvider>
      <Header />
      {children}
      <Footer />
    </ReduxProvider>
  );
}
