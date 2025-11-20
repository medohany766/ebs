"use client"

import { useEffect, useRef } from "react"
import { Bold, Italic, Underline, List, ListOrdered, Link as LinkIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
}

export function RichTextEditor({ value, onChange }: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const editor = editorRef.current
    if (!editor) return
    if (editor.innerHTML !== value) {
      editor.innerHTML = value || ""
    }
  }, [value])

  const applyCommand = (command: string, parameter?: string) => {
    editorRef.current?.focus()
    document.execCommand(command, false, parameter)
    handleInput()
  }

  const handleInput = () => {
    const editor = editorRef.current
    if (!editor) return
    onChange(editor.innerHTML)
  }

  const promptForLink = () => {
    const url = window.prompt("Enter URL")
    if (!url) return
    applyCommand("createLink", url)
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2 rounded-md border bg-muted/40 p-2">
        <Button type="button" variant="outline" size="icon" onClick={() => applyCommand("bold")}
          className="h-8 w-8">
          <Bold className="h-4 w-4" />
        </Button>
        <Button type="button" variant="outline" size="icon" onClick={() => applyCommand("italic")}
          className="h-8 w-8">
          <Italic className="h-4 w-4" />
        </Button>
        <Button type="button" variant="outline" size="icon" onClick={() => applyCommand("underline")}
          className="h-8 w-8">
          <Underline className="h-4 w-4" />
        </Button>
        <Button type="button" variant="outline" size="icon" onClick={() => applyCommand("insertUnorderedList")}
          className="h-8 w-8">
          <List className="h-4 w-4" />
        </Button>
        <Button type="button" variant="outline" size="icon" onClick={() => applyCommand("insertOrderedList")}
          className="h-8 w-8">
          <ListOrdered className="h-4 w-4" />
        </Button>
        <Button type="button" variant="outline" size="icon" onClick={promptForLink}
          className="h-8 w-8">
          <LinkIcon className="h-4 w-4" />
        </Button>
      </div>
      <div
        ref={editorRef}
        contentEditable
        className={cn(
          "min-h-[240px] w-full rounded-md border bg-background px-3 py-2 text-sm",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        )}
        onInput={handleInput}
      />
    </div>
  )
}
