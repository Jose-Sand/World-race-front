"use client";
import { AuthProvider } from "@/context/auth.context";
import React from "react";

export default function AppWrapper({
    children
}: {
    children: React.ReactNode
}) {
    return (
        <AuthProvider>
          {children}
        </AuthProvider>
    )
}
