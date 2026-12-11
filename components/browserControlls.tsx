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

export default function BrowserControlls() {
    const router = useRouter();

    function searchForResults(e: any) {
        e.preventDefault();

        const search = String(new FormData(e.currentTarget).get("search") ?? "").trim();

        if (!search) {
            alert("Enter a website address.");
            return;
        }

        try {
            router.push(`${search}`);
        } catch {
            alert("Enter a valid website address.");
            return;
        }
    }

    return(
    <div>
        <Card className="fixed inset-x-0 top-15 z-50 w-full rounded-none h-12 py-0">
            <form onSubmit={searchForResults}>
                <Card className="items-center justify-center w-full py-0 rounded-none px-2">
                    <Input name="search" type="search" placeholder="Enter search..." className="ml-5 mr-5 mt-2 mb-2" />
                </Card>
            </form>
        </Card>
    </div>
    )
}