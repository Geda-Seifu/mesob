import { WorldNav } from "@/components/world-nav";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <WorldNav />
      {children}
    </>
  );
}
