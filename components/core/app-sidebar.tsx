import * as React from "react"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInput,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
// import { createClient } from "@/utils/supabase/server"
import { redirect } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { RiDashboardFill, RiDashboardLine, RiHomeLine, RiKanbanView, RiLineChartLine, RiLogoutCircleLine, RiPlayList2Line, RiPuzzleLine, RiRoadMapFill, RiRoadMapLine, RiSettingsLine, RiSurveyLine, RiTodoLine, RiUserLine } from "@remixicon/react"
import { useTheme } from "next-themes"
// import { ModeToggle } from "@/components/core/mode-toggle"
// import { NavUser } from "./nav-user"
import { ModeToggle } from "./mode-toggle"
import { NavUser } from "./nav-user"
// import Feedback from "./Feedback"
// import Plan from "./Plan"
// import { Subscription } from "@/types/subscription.types"
// import { PostgrestError } from "@supabase/supabase-js"

const dataNav = {
    navMain: [
        {
            title: "Overview",
            url: "/dashboard",
            icon: <RiDashboardLine />,
        },
        {
            title: "Live Map",
            url: "/search",
            icon: <RiRoadMapLine />,
        },
        // {
        //     title: "Results",
        //     url: "/scrapers-results",
        //     icon: <RiTodoLine />,
        // },
        {
            title: "Projects",
            url: "/projects",
            icon: <RiKanbanView />,
        },
        {
            title: "Activity",
            url: "/history",
            icon: <RiSurveyLine />,
        },

    ],
}

export async function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {

    // const supabase = await createClient()

    // const { data, error } = await supabase.auth.getUser()
    // if (error || !data?.user) {
    //     // redirect('/login')
    // }

    // GET USER ID
    // const id = data.user?.id

    // let { data: subscription, error: errorSubs } = await supabase
    //     .from('subscription')
    //     .select('plan(name)')
    //     .eq("user_id", id)
    //     .single() as {
    //         data: Subscription | null,
    //         error: PostgrestError | null
    //     };
    // if (errorSubs) {
    //     throw new Error(errorSubs.message);
    // }
    // if (!subscription) {
    //     throw new Error("Data plan tidak lengkap atau kosong.");
    // }


    // const signOut = async () => {
    //     "use server";
    //     const supabase = await createClient();

    //     const { error } = await supabase.auth.signOut();
    //     if (error) {
    //         console.error("Error signing out:", error);
    //     }
    //     redirect("/login");
    // };

    return (
        <Sidebar side="left" variant="inset" collapsible="icon" {...props}>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem className="flex items-center justify-center gap-2">
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/" className="flex items-center">
                                <Image
                                    className="h-10 w-fit"
                                    src="/assets/images/evolty_logo.png"
                                    alt="Evolty Logo"
                                    width={7500}
                                    height={7500}
                                    priority
                                />
                                <span className="font-bold text-lg">Evolty</span>
                            </Link>
                        </SidebarMenuButton>

                        {/* Dark Mode Toggle */}
                        <div className="group-data-[collapsible=icon]:hidden">
                            <ModeToggle />
                        </div>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {dataNav.navMain.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild tooltip={item.title}>
                                        <a href={item.url} suppressHydrationWarning>
                                            {item.icon}
                                            <span className="font-medium">{item.title}</span>
                                        </a>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}

                            {/* FEEDBACK */}
                            {/* <SidebarMenuItem>
                                <Feedback />
                            </SidebarMenuItem> */}


                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                {/* {data?.user &&
                    <SidebarGroup className="mt-auto">
                        <SidebarGroupContent>
                            <SidebarMenu>
                                <SidebarMenuItem>
                                    <SidebarMenuButton onClick={signOut}>
                                        <LogOut />
                                        <span className="font-medium font-encode-sans">Log out</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                } */}



            </SidebarContent>
            <SidebarFooter>
                <NavUser user={{
                    name: "Hasnat Ferdiananda",
                    email: "hasnatferdiananda5@gmail.com",
                    avatar: "https://github.com/hasnat5.png",
                }} />
            </SidebarFooter>
        </Sidebar>
    )
}
