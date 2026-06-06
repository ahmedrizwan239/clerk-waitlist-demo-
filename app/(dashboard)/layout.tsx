import { auth } from "@clerk/nextjs/server";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await auth.protect();

  return (
    <div
      className="flex flex-1 flex-col"
      style={{ backgroundColor: "#09090b" }}
    >
      {children}
    </div>
  );
}
