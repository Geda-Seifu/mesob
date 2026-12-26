import { WeightNav } from "@/components/weight-nav";

export default function Layout({ children }: LayoutProps<"/weight">) {
  return (
    <>
      <WeightNav />
      {children}
    </>
  );
}
