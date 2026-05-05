"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ClubCard } from "@/components/club-card"
import type { Club } from "@/lib/club-data"
import type { FetchDebug } from "@/lib/fetch-clubs"
import { Search, AlertTriangle, ExternalLink } from "lucide-react"

interface ClubsPageProps {
  initialClubs: Club[]
  initialCategories: string[]
  debug: FetchDebug
}

export function ClubsPage({ initialClubs, initialCategories, debug }: ClubsPageProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("全部")

  const filteredClubs = initialClubs.filter((club) => {
    const matchesSearch =
      club.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      club.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory =
      selectedCategory === "全部" || club.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <header className="relative overflow-hidden bg-gradient-to-br from-primary/15 via-background to-secondary/30 pb-14 pt-16">
        <div className="absolute right-4 top-4 sm:right-6 sm:top-5">
          <a href="https://tschool-students.github.io/" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" className="gap-2 border-primary/30 text-primary hover:bg-primary/10 hover:border-primary/60">
              <ExternalLink className="h-3.5 w-3.5" />
              學生會官方網站
            </Button>
          </a>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 right-1/4 h-56 w-56 rounded-full bg-accent/15 blur-2xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            數位實驗高中
          </span>
          <h1 className="mt-1 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            社團總覽
          </h1>
          <div className="mx-auto mt-8 max-w-lg">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="搜尋社團名稱或簡介..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-12 rounded-xl border-border/60 bg-card pl-12 pr-4 text-base shadow-md focus:border-primary"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Sticky Toolbar — category filters only */}
      <div className="sticky top-0 z-20 border-b border-border/50 bg-background/85 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {initialCategories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "border-border/50 bg-card/50 hover:border-primary/50 hover:bg-primary/10"
                  }
                >
                  {category}
                </Button>
              ))}
            </div>
            <span className="hidden shrink-0 text-sm text-muted-foreground sm:inline">
              共{" "}
              <span className="font-medium text-foreground">{filteredClubs.length}</span>{" "}
              個社團
              {selectedCategory !== "全部" && (
                <>
                  {" "}·{" "}
                  <span className="font-medium text-primary">{selectedCategory}</span>
                </>
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:max-w-[70vw]">
        {/* Data load failed — show debug panel */}
        {initialClubs.length === 0 && (
          <div className="mb-8 rounded-xl border border-amber-400/40 bg-amber-50/60 p-5 font-mono text-sm dark:bg-amber-950/30">
            <div className="mb-3 flex items-center gap-2 text-amber-700 dark:text-amber-400">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span className="font-semibold not-italic">資料載入失敗 · Debug 資訊</span>
            </div>
            <dl className="space-y-2 text-xs">
              <div className="flex gap-3">
                <dt className="w-36 shrink-0 text-muted-foreground">CLUBS_SHEET_URL</dt>
                <dd className={debug.sheetUrlConfigured ? "text-foreground break-all" : "text-destructive"}>
                  {debug.sheetUrlPreview}
                </dd>
              </div>
              {debug.fetchStatus !== undefined && (
                <div className="flex gap-3">
                  <dt className="w-36 shrink-0 text-muted-foreground">HTTP Status</dt>
                  <dd className={debug.fetchStatus === 200 ? "text-green-600 dark:text-green-400" : "text-destructive"}>
                    {debug.fetchStatus}
                  </dd>
                </div>
              )}
              {debug.fetchError && (
                <div className="flex gap-3">
                  <dt className="w-36 shrink-0 text-muted-foreground">錯誤訊息</dt>
                  <dd className="text-destructive break-all">{debug.fetchError}</dd>
                </div>
              )}
              {debug.detectedHeaders && debug.detectedHeaders.length > 0 && (
                <div className="flex gap-3">
                  <dt className="w-36 shrink-0 text-muted-foreground">偵測到的欄位</dt>
                  <dd className="text-foreground break-all">{debug.detectedHeaders.join(", ")}</dd>
                </div>
              )}
              {debug.totalRows !== undefined && (
                <div className="flex gap-3">
                  <dt className="w-36 shrink-0 text-muted-foreground">CSV 資料列數</dt>
                  <dd className="text-foreground">{debug.totalRows}</dd>
                </div>
              )}
              {debug.parsedClubs !== undefined && (
                <div className="flex gap-3">
                  <dt className="w-36 shrink-0 text-muted-foreground">成功解析社團</dt>
                  <dd className={debug.parsedClubs > 0 ? "text-green-600 dark:text-green-400" : "text-destructive"}>
                    {debug.parsedClubs}
                  </dd>
                </div>
              )}
              {debug.rawCsvPreview && (
                <div className="mt-3 flex flex-col gap-1">
                  <dt className="text-muted-foreground">原始 CSV（前 600 字元）</dt>
                  <dd>
                    <pre className="overflow-x-auto rounded-md bg-secondary/50 p-3 text-[11px] leading-relaxed text-foreground whitespace-pre-wrap break-all">
                      {debug.rawCsvPreview}
                    </pre>
                  </dd>
                </div>
              )}
            </dl>
          </div>
        )}

        {/* Search returned nothing (but data loaded fine) */}
        {initialClubs.length > 0 && filteredClubs.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="rounded-full bg-secondary/50 p-4">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-lg font-medium text-foreground">
              找不到符合條件的社團
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              請嘗試其他搜尋關鍵字或分類
            </p>
          </div>
        )}

        {filteredClubs.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredClubs.map((club) => (
              <ClubCard key={club.id} club={club} />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-border/50 bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-muted-foreground">
            © 數位實驗高中學生會秘書部
          </p>
        </div>
      </footer>
    </div>
  )
}
