import {
    RiKanbanView,
    RiLineChartLine,
    RiRoadMapLine,
    RiSurveyLine,
} from "@remixicon/react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"

const quickStartItems = [
    {
        title: "Find a New Site",
        description:
            "Find any area and explore AI based demand heatmaps to identify high-potential zones.",
        action: "Start Search",
        href: "/search",
        icon: RiRoadMapLine,
    },
    {
        title: "Analyze My Saved Projects",
        description:
            "Shortlist the best areas for deployment and compare metrics side by side.",
        action: "Go to Projects",
        href: "/projects",
        icon: RiKanbanView,
    },
    {
        title: "Track your activity",
        description:
            "Track your recent activity to stay informed about your latest actions, all in one place.",
        action: "View My Activity",
        href: "/history",
        icon: RiSurveyLine,
    },
]

const demandLocations = [
    {
        name: "FIVALES Auto",
        address: "Jalan BSD Raya Utama, Pagedangan",
    },
    {
        name: "Sealed Coffee - B Residence Apartment",
        address: "Gang Kavling 3 Jalan BSD Raya, Barat Jalan Edutown No.I",
    },
    {
        name: "GLAM ON AEON BSD",
        address: "BSD City, Aeon Mall BSD, Jalan BSD Raya Utama Lt 2 no 249, Pagedangan",
    },
]

const summaryStats = [
    { label: "Location LookUp", value: "3" },
    { label: "ROI Views", value: "0" },
    { label: "Total Compare", value: "0" },
]

function Sparkline() {
    return (
        <svg viewBox="0 0 88 36" className="h-8 w-20 text-primary" fill="none">
            <path
                d="M1 25L11 27L20 13L29 31L39 18L48 21L58 8L67 3L77 19L87 15"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

export default function Page() {
    return (
        <section className="bg-background">
            <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-4 md:px-6">
                <div className="flex items-center gap-2">
                    <SidebarTrigger className="-ml-1" />
                    <Separator orientation="vertical" className="mr-2 h-4" />
                    <h3 className="text-lg font-semibold text-foreground">Hello, Hasnat</h3>
                </div>

                <div className="flex items-center gap-3">
                    <Button className="h-10 rounded-xl px-6 text-sm">
                        Upgrade
                    </Button>
                </div>
            </header>
            <Separator />

            <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-4 md:p-6">
                <Card className="rounded-2xl border-0 bg-primary py-6 text-primary-foreground ring-0">
                    <CardContent className="space-y-2">
                        <h2 className="text-2xl font-semibold">Welcome To Evolty 👋</h2>
                        <p className="text-base text-primary-foreground/90">
                            Start by searching a location to discover profitable EV charging
                            spots and unlock AI-Driven Insights
                        </p>
                    </CardContent>
                </Card>

                <section className="space-y-4">
                    <h3 className="text-2xl font-semibold text-foreground">Quick Start</h3>
                    <div className="grid gap-4 lg:grid-cols-3">
                        {quickStartItems.map((item) => (
                            <Card key={item.title} className="rounded-3xl bg-white py-6">
                                <CardContent className="flex h-full flex-col gap-5">
                                    <div className="flex items-center gap-4">
                                        <div className="rounded-full bg-primary/10 p-4 text-primary">
                                            <item.icon className="size-6" />
                                        </div>
                                        <h4 className="text-xl font-semibold leading-snug text-foreground">
                                            {item.title}
                                        </h4>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                    <Button
                                        asChild
                                        className="mt-auto h-11 rounded-2xl text-sm"
                                    >
                                        <Link href={item.href}>{item.action}</Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>

                <section className="space-y-4">
                    <h3 className="text-2xl font-semibold text-foreground">Overview</h3>
                    <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
                        <Card className="rounded-3xl bg-white py-6">
                            <CardHeader>
                                <CardTitle className="text-xl font-semibold text-foreground">
                                    High Demand Locations
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {demandLocations.map((location) => (
                                    <Card key={location.name} className="rounded-2xl py-5">
                                        <CardContent className="grid gap-4 lg:grid-cols-[1.6fr_1fr] lg:items-center">
                                            <div className="space-y-2">
                                                <h4 className="text-lg font-semibold text-foreground">
                                                    {location.name}
                                                </h4>
                                                <p className="text-sm text-muted-foreground">{location.address}</p>
                                            </div>
                                            <div className="space-y-2">
                                                <p className="text-sm text-muted-foreground">Demand Level</p>
                                                <p className="text-sm font-semibold text-primary">Medium</p>
                                                <div className="flex items-center justify-between text-sm text-muted-foreground">
                                                    <span>Demand Score</span>
                                                    <span className="font-semibold text-primary">0/0</span>
                                                </div>
                                                <div className="h-2.5 rounded-full bg-primary/15">
                                                    <div className="h-2.5 w-full rounded-full bg-primary" />
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </CardContent>
                        </Card>

                        <Card className="rounded-3xl bg-white py-6">
                            <CardContent className="space-y-8 pt-2">
                                {summaryStats.map((stat) => (
                                    <div key={stat.label} className="flex items-center justify-between gap-4">
                                        <div className="space-y-1">
                                            <p className="text-base text-muted-foreground">{stat.label}</p>
                                            <p className="text-3xl font-semibold text-foreground">{stat.value}</p>
                                        </div>
                                        <div className="rounded-lg bg-primary/10 p-3 text-primary">
                                            <Sparkline />
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </section>

                <section className="space-y-4">
                    <h3 className="text-2xl font-semibold text-foreground">Recent Projects</h3>
                    <Card className="rounded-3xl bg-white py-10">
                        <CardContent className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
                            <div className="rounded-3xl bg-primary/10 p-8 text-primary">
                                <RiLineChartLine className="size-16" />
                            </div>
                            <h4 className="text-2xl font-semibold text-foreground">No Project saved</h4>
                            <p className="text-base text-muted-foreground">
                                Start searching on the map page and save high demand location for
                                future use
                            </p>
                            <Button
                                asChild
                                className="h-11 rounded-2xl px-10 text-sm"
                            >
                                <Link href="/search">Go to Map</Link>
                            </Button>
                        </CardContent>
                    </Card>
                </section>
            </div>
        </section>
    )
}
