"use client"

import { useEffect, useState } from "react"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function WindowFrame() {
    const router = useRouter();

    function returnToDesktop() {
        router.push("/");
    }

    return(
    <div>
        <Card className="fixed inset-x-0 top-0 z-50 w-full rounded-none h-15 py-0">
            <div className="flex h-full justify-between gap-2 px-2">
                <div></div>
                <Button type="button" variant="destructive" onClick={returnToDesktop} className="w-12 h-12 shrink-0 items-center justify-center py-0 ml-2 mt-1 hover: cursor-pointer">Close</Button>
            </div>
        </Card>
    </div>
    )
}