"use client"

import React, { useState } from 'react'
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import TaskBar from "@/components/taskbar";
import WindowFrame from '@/components/windowFrame';

export default function BrowserPage() {
    const { data: session, isPending } = authClient.useSession();
    const [urlError, setUrlError] = useState("");
    const router = useRouter();

    // const [homeMenuState, setHomeMenuState] = useState(false);

    // function toggleHomeMenuState() {
    // setHomeMenuState(!homeMenuState);
    // }

    // function linkToBrowser() {
    //     router.push("/browser");
    // }

    // async function signOut() {
    // await authClient.signOut({
    //     fetchOptions: {
    //     onSuccess: () => {
    //         router.push("/login");
    //     },
    //     },
    // });
    // }

    function searchForResults(e: any) {
        e.preventDefault();

        const search = String(new FormData(e.currentTarget).get("search") ?? "").trim();

        if (!search) {
            alert("Enter a website address.");
            return;
        }

        try {
            router.push(`browser/websites/${search}`);
        } catch {
            alert("Enter a valid website address.");
            return;
        }
    }

    // fetch('https://cors.io/?url=https://www.beamng.com/game/')
    // .then(response => response.json())
    // .then(data => {
    //     console.log('Status:', data.status);
    //     console.log('Body:', data.body);
    // });

    return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans bg-gray-900 gap-5 pt-5 pb-5">
    <WindowFrame></WindowFrame>
    <TaskBar></TaskBar>
      <form onSubmit={searchForResults}>
        <Card className="items-center justify-center w-full max-w-sm p-5">
            <h1>Search</h1>
            <Input name="search" type="search" placeholder="Enter search..." />
        </Card>
      </form>
    </div>
    );
}