// import { AppSidebar } from "@/components/core/app-sidebar"
import { AppSidebar } from "@/components/core/app-sidebar"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { Toaster } from "sonner"
// import { usePathname } from "next/navigation"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {


    return (

        <SidebarProvider
            style={
                {
                    "--sidebar-width": "14rem",
                    "--sidebar-width-mobile": "20rem",
                } as React.CSSProperties
            }
            defaultOpen={true}
        >
            <AppSidebar />
            <SidebarInset className="min-w-0">
                {/* <header className="flex h-16 shrink-0 items-center gap-2">
                    <div className="flex items-center gap-2 px-4">
                        <SidebarTrigger className="-ml-1" />
                        <Separator orientation="vertical" className="mr-2 h-4" />
                        <h3>Canellia</h3>
                    </div>
                </header>
                <div className="flex flex-1 flex-col gap-4 p-4 pt-0">


                </div> */}
                {children}
                <Toaster
                    richColors
                    closeButton
                    position="top-right"
                    toastOptions={{
                        classNames: {
                            title: 'font-cormorant! font-bold! text-lg!',
                            description: 'font-encode-sans!',
                        },
                    }}
                />
            </SidebarInset>
        </SidebarProvider>
    )
}