"use client"

import dynamic from "next/dynamic"

// Split client views at the client boundary. Next still renders the selected
// screen into the static page, without shipping the other editors with it.
export const Settings = dynamic(
  () => import("@/components/lab/screens/settings")
)
export const Files = dynamic(() => import("@/components/lab/screens/files"))
export const Agent = dynamic(() => import("@/components/lab/screens/agent"))
export const Records = dynamic(() => import("@/components/lab/screens/records"))
export const Product = dynamic(() => import("@/components/lab/screens/product"))
export const Photos = dynamic(() => import("@/components/lab/screens/photos"))
export const Issues = dynamic(() => import("@/components/lab/screens/issues"))
export const Kit = dynamic(() => import("@/components/lab/screens/kit"))
export const Docs = dynamic(() => import("@/components/lab/screens/docs"))
