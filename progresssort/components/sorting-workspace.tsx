"use client"

import type React from "react"

import { useDroppable } from "@dnd-kit/core"
import { Card, CardContent } from "@/components/ui/card"
import { useState } from "react"

interface SortingWorkspaceProps {
  rows: (number | null)[][]
  swappedIndices: Record<number, number[]>
  setRows: React.Dispatch<React.SetStateAction<(number | null)[][]>>
  trackCellChange: (rowIndex: number, colIndex: number, oldValue: number | null) => void
}

export function SortingWorkspace({ rows, swappedIndices, setRows, trackCellChange }: SortingWorkspaceProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: "workspace-dropzone",
  })

  // Track which cell is being dragged
  const [draggedCell, setDraggedCell] = useState<{ rowIndex: number; numIndex: number } | null>(null)

  // Handle drag start
  const handleDragStart = (rowIndex: number, numIndex: number) => {
    setDraggedCell({ rowIndex, numIndex })
  }

  // Handle drag over a cell
  const handleDragOver = (e: React.DragEvent, rowIndex: number, numIndex: number) => {
    e.preventDefault()
  }

  // Handle drop on a cell
  const handleDrop = (e: React.DragEvent, rowIndex: number, numIndex: number) => {
    e.preventDefault()

    if (!draggedCell) return

    const newRows = [...rows]
    const sourceValue = rows[draggedCell.rowIndex][draggedCell.numIndex]

    if (sourceValue === null) return

    // Case 1: Dragging from the row directly above
    if (draggedCell.rowIndex === rowIndex - 1) {
      // Track the old value for undo
      trackCellChange(rowIndex, numIndex, newRows[rowIndex][numIndex])

      // Update the cell with the new value
      newRows[rowIndex][numIndex] = sourceValue
      setRows(newRows)
    }
    // Case 2: Dragging within the same row (swap elements)
    else if (draggedCell.rowIndex === rowIndex && draggedCell.numIndex !== numIndex) {
      // Track the old value for undo (we'll only track the target cell for simplicity)
      trackCellChange(rowIndex, numIndex, newRows[rowIndex][numIndex])

      // Swap the elements
      const targetValue = newRows[rowIndex][numIndex]
      newRows[rowIndex][numIndex] = sourceValue
      newRows[rowIndex][draggedCell.numIndex] = targetValue

      setRows(newRows)
    }

    setDraggedCell(null)
  }

  // Check if a number has changed position compared to the row above
  const hasChangedPosition = (rowIndex: number, numIndex: number, value: number | null): boolean => {
    if (rowIndex === 0 || value === null) return false

    // Find the position of this value in the row above
    const rowAbove = rows[rowIndex - 1]
    const positionAbove = rowAbove.findIndex((num) => num === value)

    // If the position is different, it has changed
    return positionAbove !== -1 && positionAbove !== numIndex
  }

  return (
    <div
      ref={setNodeRef}
      className={`min-h-[300px] border-2 border-dashed rounded-lg p-4 ${
        isOver ? "border-primary bg-primary/5" : "border-muted-foreground/20"
      }`}
    >
      {rows.length === 0 ? (
        <div className="h-full flex items-center justify-center text-muted-foreground">
          Drag a data set here to begin sorting
        </div>
      ) : (
        <div className="space-y-4">
          {rows.map((row, rowIndex) => (
            <Card key={rowIndex} className="bg-background">
              <CardContent className="p-3">
                <div className="flex flex-wrap gap-2">
                  {row.map((num, numIndex) => {
                    const isSwapped = swappedIndices[rowIndex]?.includes(numIndex)
                    const hasChanged = hasChangedPosition(rowIndex, numIndex, num)

                    return (
                      <div
                        key={numIndex}
                        className={`w-10 h-10 flex items-center justify-center border rounded-md font-medium ${
                          isSwapped || hasChanged
                            ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                            : "bg-background"
                        } ${num === null ? "border-dashed" : ""} ${
                          num !== null ? "cursor-grab active:cursor-grabbing" : ""
                        }`}
                        draggable={num !== null}
                        onDragStart={() => handleDragStart(rowIndex, numIndex)}
                        onDragOver={(e) => handleDragOver(e, rowIndex, numIndex)}
                        onDrop={(e) => handleDrop(e, rowIndex, numIndex)}
                      >
                        {num !== null ? num : ""}
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

