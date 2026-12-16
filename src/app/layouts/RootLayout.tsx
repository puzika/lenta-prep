import type { ReactNode } from "react"
import { Header } from "@/widgets/header";
import "../styles/global.css";

type RootLayoutProps = {
  children: ReactNode | ReactNode[],
}

export const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    <html>
      <body className="width-variables color-variables height-variables padding-variables gap-variables radius-variables">
        <Header />
        {children}
      </body>
    </html>
  )
}