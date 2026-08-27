"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"

import {
    RiArrowLeftSLine,
    RiArrowRightSLine,
    RiBookmarkLine,
    RiCloseLine,
    RiLoaderLine,
    RiMapPin2Fill,
    RiMapPin2Line,
    RiNotification3Line,
    RiSearchLine,
} from "@remixicon/react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"

const BsdMap = dynamic(() => import("@/components/search/bsd-map").then((mod) => mod.BsdMap), {
    ssr: false,
})

const forecastLocations = [
    {
        name: "FIVALES Auto",
        address: "Jalan BSD Raya Utama, Pagedangan",
        coordinates: [-6.3024, 106.6507] as [number, number],
        demand: "Medium",
        roiTrend: [50, 53, 55, 57, 59, 61],
        estimatedRoi: "+12.4%",
    },
    {
        name: "Sealed Coffee - B Residence Apartment",
        address: "Gang Kavling 3 Jalan BSD Raya, Barat Jalan Edutown No.I",
        coordinates: [-6.3052, 106.6462] as [number, number],
        demand: "Medium",
        roiTrend: [48, 50, 52, 55, 57, 60],
        estimatedRoi: "+11.2%",
    },
    {
        name: "GLAM ON AEON BSD",
        address: "BSD City, Aeon Mall BSD, Jalan BSD Raya Utama Lt 2 no 249, Pagedangan",
        coordinates: [-6.3036, 106.6435] as [number, number],
        demand: "Medium",
        roiTrend: [52, 54, 56, 58, 60, 63],
        estimatedRoi: "+13.8%",
    },
]

const roiChartConfig = {
    roi: {
        label: "ROI",
        color: "hsl(var(--primary))",
    },
} satisfies ChartConfig

const SEARCH_LOADING_MS = 2000

export default function SearchPage() {
    const [searchQuery, setSearchQuery] = useState("")
    const [selectedLocation, setSelectedLocation] = useState<(typeof forecastLocations)[number] | null>(null)
    const [showForecastLocations, setShowForecastLocations] = useState(false)
    const [isSearching, setIsSearching] = useState(false)
    const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const roiMonths = ["Mar", "May", "Jul", "Sep", "Nov", "Feb"]
    const roiChartData = roiMonths.map((month, index) => ({
        month,
        roi: selectedLocation?.roiTrend[index] ?? 0,
    }))

    useEffect(() => {
        return () => {
            if (searchTimeoutRef.current) {
                clearTimeout(searchTimeoutRef.current)
            }
        }
    }, [])

    const handleSelectLocation = () => {
        if (isSearching) return

        if (searchTimeoutRef.current) {
            clearTimeout(searchTimeoutRef.current)
        }

        setSelectedLocation(null)
        setShowForecastLocations(false)
        setIsSearching(true)

        searchTimeoutRef.current = setTimeout(() => {
            setIsSearching(false)
            setShowForecastLocations(true)
        }, SEARCH_LOADING_MS)
    }

    const handleBack = () => {
        if (searchTimeoutRef.current) {
            clearTimeout(searchTimeoutRef.current)
        }

        setIsSearching(false)
        setShowForecastLocations(false)
        setSelectedLocation(null)
    }

    const isResultsPanelExpanded = isSearching || showForecastLocations

    return (
        <section className="bg-background">
            <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-4 md:px-6">
                <div className="flex items-center gap-2">
                    <SidebarTrigger className="-ml-1" />
                    <Separator orientation="vertical" className="mr-2 h-4" />
                    <h3 className="text-lg font-semibold text-foreground">Live Search</h3>
                </div>

                <div className="flex items-center gap-3">

                    <Button className="h-10 rounded-xl px-6 text-sm">Upgrade</Button>

                </div>
            </header>
            <Separator />

            {/* <div className="p-4 md:p-6"> */}
            <div>
                <Card className="relative h-[calc(100vh-8.5rem)] min-h-[640px] overflow-hidden rounded-3xl border border-border bg-[#edf4ef] p-0">
                    <div className="absolute inset-0 z-0">
                        <BsdMap
                            locations={forecastLocations}
                            selectedLocationName={selectedLocation?.name}
                            showCoverage={showForecastLocations}
                            onSelectLocation={(locationName) => {
                                const location = forecastLocations.find((item) => item.name === locationName)
                                if (location) {
                                    setSelectedLocation(location)
                                }
                            }}
                        />
                    </div>

                    <Card
                        className={`absolute left-6 top-6 z-10 w-full max-w-full rounded-3xl bg-background py-4 shadow-lg md:w-4/12 ${isResultsPanelExpanded ? "h-[calc(100%-3rem)]" : "h-auto"
                            }`}
                    >
                        <CardContent className={`flex flex-col gap-3 ${isResultsPanelExpanded ? "h-full" : ""}`}>
                            <div className="flex items-center gap-2 rounded-2xl border border-input bg-background px-3 py-2">
                                <RiSearchLine className="size-5 text-muted-foreground" />
                                <Input
                                    value={searchQuery}
                                    onChange={(event) => setSearchQuery(event.target.value)}
                                    placeholder="Search location..."
                                    className="h-auto border-0 p-0 text-sm shadow-none focus-visible:ring-0"
                                />
                                <RiMapPin2Line className="size-5 text-muted-foreground" />
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                <select className="h-7 flex-1 border border-input bg-background px-4 text-sm text-foreground outline-none">
                                    <option>All</option>
                                </select>
                                <select className="h-7 flex-1 border border-input bg-background px-4 text-sm text-foreground outline-none">
                                    <option>5km range</option>
                                </select>
                                {/* <Button className="h-10 rounded-full px-4 text-sm">Go</Button> */}
                                <Button
                                    size="sm"
                                    className="h-7 text-sm"
                                    disabled={isSearching}
                                    onClick={handleSelectLocation}
                                >
                                    {isSearching ? "Searching..." : "Select Location"}
                                </Button>
                            </div>

                            {isSearching && (
                                <div className="flex flex-1 flex-col items-center justify-center gap-3 py-12 text-muted-foreground">
                                    <RiLoaderLine className="size-8 animate-spin text-primary" />
                                    <p className="text-sm">Searching forecast locations...</p>
                                </div>
                            )}

                            {showForecastLocations && !isSearching && (
                                <>
                                    <div className="flex-1 space-y-4 overflow-y-auto pr-1">
                                        <div className="grid grid-cols-2 gap-4 border-b border-border pb-2">
                                            <button className="border-b-2 border-primary pb-2 text-left text-sm font-medium text-primary">
                                                Forecast Locations
                                            </button>
                                            <button className="pb-2 text-left text-sm text-muted-foreground">
                                                Existing Location
                                            </button>
                                        </div>

                                        {forecastLocations.map((location) => (
                                            <Card
                                                key={location.name}
                                                onClick={() => setSelectedLocation(location)}
                                                className={`cursor-pointer rounded-3xl border py-4 transition ${selectedLocation?.name === location.name
                                                    ? "border-primary/40 bg-primary/5"
                                                    : "border-transparent bg-muted/40 hover:border-primary/20"
                                                    }`}
                                            >
                                                <CardContent className="space-y-3">
                                                    <div className="flex items-start justify-between gap-3">
                                                        <Badge
                                                            variant="secondary"
                                                            className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-sm text-primary hover:bg-primary/10"
                                                        >
                                                            <span className="size-2 rounded-full bg-primary" />
                                                            {location.demand}
                                                        </Badge>
                                                        <button className="text-primary">
                                                            <RiBookmarkLine className="size-6" />
                                                        </button>
                                                    </div>

                                                    <div className="space-y-1">
                                                        <h4 className="text-base leading-tight font-semibold text-foreground">
                                                            {location.name}
                                                        </h4>
                                                        <div className="flex items-start gap-2 text-sm text-foreground">
                                                            <RiMapPin2Fill className="mt-0.5 size-5 shrink-0 text-foreground" />
                                                            <p className="leading-snug">{location.address}</p>
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between pt-1">
                                        <Button
                                            variant="ghost"
                                            className="h-10 px-2 text-base text-muted-foreground"
                                            onClick={handleBack}
                                        >
                                            <RiArrowLeftSLine className="size-6" />
                                            Back
                                        </Button>
                                        <Button variant="ghost" className="h-10 px-2 text-base text-foreground">
                                            Next
                                            <RiArrowRightSLine className="size-6" />
                                        </Button>
                                    </div>
                                </>
                            )}
                        </CardContent>
                    </Card>

                    {showForecastLocations && selectedLocation && (
                        <Card className="absolute right-6 top-6 z-10 w-full max-w-[360px] rounded-3xl bg-background p-0 shadow-lg">
                            <CardContent className="space-y-6 p-6">
                                <div className="flex items-start justify-between gap-3">
                                    <h3 className="text-xl font-semibold text-foreground">{selectedLocation.name}</h3>
                                    <button
                                        type="button"
                                        onClick={() => setSelectedLocation(null)}
                                        className="text-foreground/80 transition-colors hover:text-foreground"
                                    >
                                        <RiCloseLine className="size-8" />
                                    </button>
                                </div>

                                <div className="grid grid-cols-[auto_1fr] gap-3 text-sm">
                                    <p className="font-medium text-foreground">Location</p>
                                    <p className="text-right text-muted-foreground">{selectedLocation.address}</p>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <p className="font-semibold text-foreground">ROI Graph</p>
                                        <p className="text-sm font-medium text-primary">
                                            Est. ROI {selectedLocation.estimatedRoi}
                                        </p>
                                    </div>

                                    <div className="rounded-2xl border border-dashed border-border p-3">
                                        <ChartContainer config={roiChartConfig} className="h-[170px] w-full aspect-auto">
                                            <AreaChart accessibilityLayer data={roiChartData} margin={{ left: 0, right: 0, top: 8, bottom: 0 }}>
                                                <CartesianGrid vertical={false} strokeDasharray="4 4" />
                                                <XAxis
                                                    dataKey="month"
                                                    tickLine={false}
                                                    axisLine={false}
                                                    tickMargin={8}
                                                />
                                                <ChartTooltip
                                                    cursor={false}
                                                    content={<ChartTooltipContent indicator="line" />}
                                                />
                                                <Area
                                                    dataKey="roi"
                                                    type="natural"
                                                    fill="var(--color-roi)"
                                                    fillOpacity={0.25}
                                                    stroke="var(--color-roi)"
                                                    strokeWidth={2}
                                                />
                                            </AreaChart>
                                        </ChartContainer>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </Card>
            </div>
        </section>
    )
}