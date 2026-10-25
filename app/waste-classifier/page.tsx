
"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import {
  Leaf,
  Camera,
  Upload,
  X,
  CheckCircle,
  AlertCircle,
  Recycle,
  Trash2,
  Settings,
  Bell,
  Search,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { LogoutButton } from "@/components/logout-button"
import { apiFetch, classifyWaste } from "@/lib/api"

interface ClassificationResult {
  category: string
  confidence: number
  disposal: string
  tips: string[]
  environmental_impact: string
  points_earned: number
}

interface ClassificationHistoryItem {
  id: string
  classification: string
  confidence: number
  recommendations?: string
  date: string
  image_url?: string
}

export default function WasteClassifierPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isClassifying, setIsClassifying] = useState(false)
  const [result, setResult] = useState<ClassificationResult | null>(null)
  const [error, setError] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [history, setHistory] = useState<ClassificationHistoryItem[]>([])
  const [isHistoryLoading, setIsHistoryLoading] = useState(true)
  const [historyError, setHistoryError] = useState("")

  const loadHistory = async () => {
    setIsHistoryLoading(true)
    setHistoryError("")

    try {
      const data = await apiFetch<ClassificationHistoryItem[]>("/api/history")
      setHistory(Array.isArray(data) ? data : [])
    } catch (err) {
      setHistoryError(
        err instanceof Error
          ? err.message
          : "Unable to load classification history.",
      )
    } finally {
      setIsHistoryLoading(false)
    }
  }

  useEffect(() => {
    void loadHistory()
  }, [])

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB")
      return
    }

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.")
      return
    }

    const reader = new FileReader()

    reader.onload = (event) => {
      setSelectedImage(event.target?.result as string)
      setSelectedFile(file)
      setError("")
      setResult(null)
    }

    reader.readAsDataURL(file)
  }

  const handleClassify = async () => {
    if (!selectedFile) {
      setError("Please select an image first.")
      return
    }

    setIsClassifying(true)
    setError("")

    try {
      const classification = (await classifyWaste(
        selectedFile,
      )) as ClassificationResult

      setResult(classification)
      await loadHistory()
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Classification failed. Please try again.",
      )
    } finally {
      setIsClassifying(false)
    }
  }

  const handleReset = () => {
    setSelectedImage(null)
    setSelectedFile(null)
    setResult(null)
    setError("")

    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950 dark:to-blue-950">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm dark:bg-gray-900/80">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2">
                <Leaf className="h-8 w-8 text-green-600" />
                <h1 className="text-2xl font-bold text-green-800 dark:text-green-400">
                  GreenWise AI
                </h1>
              </Link>

              <nav className="ml-8 hidden items-center gap-6 md:flex">
                <Link
                  href="/dashboard"
                  className="text-gray-600 hover:text-green-600 dark:text-gray-300 dark:hover:text-green-400"
                >
                  Dashboard
                </Link>

                <Link
                  href="/waste-classifier"
                  className="font-medium text-green-600"
                >
                  Classify Waste
                </Link>

                <Link
                  href="/eco-chat"
                  className="text-gray-600 hover:text-green-600 dark:text-gray-300 dark:hover:text-green-400"
                >
                  EcoChat
                </Link>

                <Link
                  href="/tracking"
                  className="text-gray-600 hover:text-green-600 dark:text-gray-300 dark:hover:text-green-400"
                >
                  Tracking
                </Link>
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" aria-label="Search">
                <Search className="h-4 w-4" />
              </Button>

              <Button variant="ghost" size="sm" aria-label="Notifications">
                <Bell className="h-4 w-4" />
              </Button>

              <Button variant="ghost" size="sm" aria-label="Settings">
                <Settings className="h-4 w-4" />
              </Button>

              <LogoutButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <h2 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
              AI Waste Classifier
            </h2>

            <p className="mx-auto max-w-2xl text-xl text-gray-600 dark:text-gray-300">
              Upload a photo of any waste item and get instant AI-powered
              classification with disposal recommendations.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Upload Section */}
            <Card className="border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="h-5 w-5 text-green-600" />
                  Upload Waste Item
                </CardTitle>

                <CardDescription>
                  Take a photo or upload an image of the item you want to
                  classify.
                </CardDescription>
              </CardHeader>

              <CardContent>
                {!selectedImage ? (
                  <div className="space-y-4">
                    <div
                      className="cursor-pointer rounded-lg border-2 border-dashed border-gray-300 p-8 text-center transition-colors hover:border-green-400 dark:border-gray-600"
                      onClick={() => fileInputRef.current?.click()}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault()
                          fileInputRef.current?.click()
                        }
                      }}
                    >
                      <Upload className="mx-auto mb-4 h-12 w-12 text-gray-400" />

                      <p className="mb-2 text-lg font-medium text-gray-600 dark:text-gray-300">
                        Click to upload or drag and drop
                      </p>

                      <p className="text-sm text-gray-500">
                        PNG, JPG, JPEG up to 5MB
                      </p>
                    </div>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageSelect}
                      className="hidden"
                    />

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        className="flex-1 bg-transparent"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Upload className="mr-2 h-4 w-4" />
                        Choose File
                      </Button>

                      <Button
                        variant="outline"
                        className="flex-1 bg-transparent"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Camera className="mr-2 h-4 w-4" />
                        Take Photo
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="relative">
                      <img
                        src={selectedImage}
                        alt="Selected item preview"
                        className="h-64 w-full rounded-lg object-cover"
                      />

                      <Button
                        variant="destructive"
                        size="sm"
                        className="absolute right-2 top-2"
                        onClick={handleReset}
                        aria-label="Remove selected image"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>

                    {error && (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    )}

                    <Button
                      onClick={handleClassify}
                      disabled={isClassifying}
                      className="w-full bg-green-600 hover:bg-green-700"
                    >
                      {isClassifying ? (
                        <>
                          <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-b-2 border-white" />
                          Classifying...
                        </>
                      ) : (
                        <>
                          <Camera className="mr-2 h-4 w-4" />
                          Classify Item
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Results Section */}
            <Card className="border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-blue-600" />
                  Classification Results
                </CardTitle>

                <CardDescription>
                  AI-powered analysis and disposal recommendations.
                </CardDescription>
              </CardHeader>

              <CardContent>
                {!result ? (
                  <div className="py-12 text-center">
                    <Camera className="mx-auto mb-4 h-16 w-16 text-gray-300" />
                    <p className="text-gray-500">
                      Upload an image to see classification results
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Classification */}
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <h3 className="text-lg font-semibold">
                          {result.category}
                        </h3>

                        <Badge variant="secondary">
                          {result.confidence}% confident
                        </Badge>
                      </div>

                      <Progress
                        value={result.confidence}
                        className="mb-4"
                      />
                    </div>

                    {/* Disposal Instructions */}
                    <div className="rounded-lg bg-green-50 p-4 dark:bg-green-900/20">
                      <div className="mb-2 flex items-center gap-2">
                        <Recycle className="h-5 w-5 text-green-600" />
                        <h4 className="font-semibold text-green-800 dark:text-green-400">
                          Disposal Method
                        </h4>
                      </div>

                      <p className="text-green-700 dark:text-green-300">
                        {result.disposal || "No disposal recommendation available."}
                      </p>
                    </div>

                    {/* Tips */}
                    <div>
                      <h4 className="mb-3 flex items-center gap-2 font-semibold">
                        <Trash2 className="h-4 w-4" />
                        Disposal Tips
                      </h4>

                      {Array.isArray(result.tips) && result.tips.length > 0 ? (
                        <ul className="space-y-2">
                          {result.tips.map((tip, index) => (
                            <li
                              key={index}
                              className="flex items-start gap-2 text-sm"
                            >
                              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
                              {tip}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-muted-foreground">
                          No disposal tips available for this image.
                        </p>
                      )}
                    </div>

                    {/* Environmental Impact */}
                    <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
                      <div className="mb-2 flex items-center gap-2">
                        <Leaf className="h-5 w-5 text-blue-600" />
                        <h4 className="font-semibold text-blue-800 dark:text-blue-400">
                          Environmental Impact
                        </h4>
                      </div>

                      <p className="text-blue-700 dark:text-blue-300">
                        {result.environmental_impact ||
                          "No environmental impact details available."}
                      </p>
                    </div>

                    {/* Points Earned */}
                    <div className="rounded-lg bg-yellow-50 p-4 text-center dark:bg-yellow-900/20">
                      <div className="mb-1 text-2xl font-bold text-yellow-600">
                        +{result.points_earned} Points
                      </div>

                      <p className="text-sm text-yellow-700 dark:text-yellow-300">
                        Great job classifying this item!
                      </p>
                    </div>

                    <Button
                      onClick={handleReset}
                      variant="outline"
                      className="w-full bg-transparent"
                    >
                      Classify Another Item
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Recent Classifications */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Recent Classifications</CardTitle>
              <CardDescription>
                Your latest waste classification history.
              </CardDescription>
            </CardHeader>

            <CardContent>
              {isHistoryLoading ? (
                <p className="text-sm text-muted-foreground">
                  Loading classification history...
                </p>
              ) : historyError ? (
                <div className="space-y-3">
                  <p className="text-sm text-red-600">{historyError}</p>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => void loadHistory()}
                  >
                    Try Again
                  </Button>
                </div>
              ) : history.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No classifications found. Classify an item to see it here.
                </p>
              ) : (
                <div className="space-y-4">
                  {history.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center"
                    >
                      {item.image_url && (
                        <img
                          src={item.image_url}
                          alt={item.classification}
                          className="h-20 w-20 rounded-md object-cover"
                        />
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold">
                            {item.classification}
                          </h3>

                          <Badge variant="secondary">
                            {item.confidence}% confident
                          </Badge>
                        </div>

                        {item.recommendations && (
                          <p className="mt-1 text-sm text-muted-foreground">
                            {item.recommendations}
                          </p>
                        )}

                        <p className="mt-2 text-xs text-muted-foreground">
                          {item.date
                            ? new Date(item.date).toLocaleString()
                            : "Date unavailable"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
