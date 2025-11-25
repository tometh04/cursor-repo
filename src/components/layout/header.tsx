"use client"

import { Sparkles, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function AppHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b px-6 bg-background">
      <div className="font-semibold">Travel Agency Manager</div>
      <div className="flex items-center gap-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="gap-2 border-primary/20 bg-primary/5 text-primary hover:bg-primary/10">
              <Sparkles className="h-4 w-4" />
              AI Copilot
            </Button>
          </SheetTrigger>
          <SheetContent className="w-[400px] sm:w-[540px] flex flex-col">
            <SheetHeader>
              <SheetTitle>AI Assistant</SheetTitle>
              <SheetDescription>
                Ask about sales, payments, or operations.
              </SheetDescription>
            </SheetHeader>
            <div className="mt-4 flex-1">
               {/* Chat Component Placeholder */}
               <div className="flex h-full flex-col items-center justify-center border-2 border-dashed rounded-lg text-muted-foreground">
                  <p>AI Chat Interface</p>
                  <p className="text-sm">Connecting to OpenAI...</p>
               </div>
            </div>
          </SheetContent>
        </Sheet>
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
        </Button>
      </div>
    </header>
  )
}
