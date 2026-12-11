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

export default function TaskBar() {
    const router = useRouter();
    const [homeMenuState, setHomeMenuState] = useState(false);

    function toggleHomeMenuState() {
        setHomeMenuState(!homeMenuState);
    }

    function linkToBrowser() {
        router.push("/browser");
    }

    async function signOut() {
        await authClient.signOut({
        fetchOptions: {
            onSuccess: () => {
            router.push("/login");
            },
        },
        });
    }
    return(
    <div>
        <Card className="fixed inset-x-0 bottom-0 z-50 w-full rounded-none h-15 py-0">
            <div className="flex h-full items-center gap-2 px-2">
            <Button type="button" onClick={toggleHomeMenuState} aria-expanded={homeMenuState} className="w-12 h-12 shrink-0 items-center justify-center py-0 ml-2 mt-1 hover: cursor-pointer">Home</Button>
            <Button type="button" onClick={linkToBrowser} className="w-12 h-12 shrink-0 items-center justify-center py-0 ml-2 mt-1 hover: cursor-pointer">Webb</Button>
            </div>
        </Card>
        {homeMenuState && (
            <Card className="fixed bottom-18 left-2 z-50 w-60 h-60 shrink-0 items-center justify-center py-0">
            <CardContent>
                <h1>Home Menu</h1>
                <Button onClick={signOut} className="hover: cursor-pointer">Log Out</Button>
            </CardContent>
            </Card>
        )}
    </div>
    )
}