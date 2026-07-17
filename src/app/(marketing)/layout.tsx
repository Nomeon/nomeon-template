import { MarketingHeader } from "@/components/layout/marketing-header";

export default function MarketingLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex flex-col">
      <MarketingHeader />
      {children}
    </div>
  )
}