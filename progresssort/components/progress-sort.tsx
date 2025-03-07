"use client"

import { useState } from "react"
import { DndContext, type DragEndEvent, closestCenter } from "@dnd-kit/core"
import { DataPanel } from "./data-panel"
import { SortingWorkspace } from "./sorting-workspace"
import { BubbleSortGuidance, InsertionSortGuidance } from "./sort-guidance"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Undo2 } from "lucide-react"

// Initial data sets
const initialDataSets = [
  [27, 9, 56, 14, 38, 72],
  [19, 42, 85, 6, 50, 77],
  [13, 67, 29, 44, 81, 10],
  [47, 18, 90, 25, 63, 11],
  [30, 69, 22, 55, 87, 16],
  [12, 45, 71, 36, 94, 21],
  [26, 88, 17, 68, 31, 75],
]

// Type for tracking cell changes
interface CellChange {
  rowIndex: number
  colIndex: number
  value: number | null
}

export default function ProgressSort() {
  const [dataSets, setDataSets] = useState(initialDataSets)
  const [workspaceRows, setWorkspaceRows] = useState<(number | null)[][]>([])
  const [activeDataSet, setActiveDataSet] = useState<number[] | null>(null)
  const [swappedIndices, setSwappedIndices] = useState<Record<number, number[]>>({})

  // Track the last cell change for undo
  const [lastChange, setLastChange] = useState<CellChange | null>(null)

  // Handle drag end from data panel to workspace
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id.toString().startsWith("dataset-") && over.id === "workspace-dropzone") {
      const datasetIndex = Number.parseInt(active.id.toString().split("-")[1])

      // Reset workspace when a new dataset is dragged in
      setLastChange(null)

      // Create an empty row with the same length as the dataset
      const emptyRow = Array(dataSets[datasetIndex].length).fill(null)

      // Set the first row as the dataset and add an empty row
      setWorkspaceRows([dataSets[datasetIndex], emptyRow])
      setActiveDataSet(dataSets[datasetIndex])
      setSwappedIndices({})
    }
  }

  // Add a new row to the workspace with progressive copying
  const addNewRow = () => {
    if (workspaceRows.length > 0) {
      const rowLength = workspaceRows[0].length
      const currentRowCount = workspaceRows.length - 1 // Subtract 1 to account for the initial data row

      // Create a new empty row
      const newRow = Array(rowLength).fill(null)

      // Determine how many elements to copy based on the cycle
      // We want to restart the cycle when we reach rowLength elements
      const cycleLength = rowLength
      const cycle = Math.floor(currentRowCount / cycleLength)
      const elementsToFill = currentRowCount % cycleLength

      // If elementsToFill is greater than 0, copy elements progressively
      if (elementsToFill > 0) {
        const previousRow = workspaceRows[workspaceRows.length - 1]

        // Copy the first N elements from the previous row
        for (let i = 0; i < elementsToFill; i++) {
          newRow[i] = previousRow[i]
        }
      }

      setLastChange(null) // Reset last change when adding a new row
      setWorkspaceRows([...workspaceRows, newRow])
    }
  }

  // Undo the last cell change
  const handleUndo = () => {
    if (lastChange) {
      const { rowIndex, colIndex, value } = lastChange
      const newRows = [...workspaceRows]
      newRows[rowIndex][colIndex] = value
      setWorkspaceRows(newRows)
      setLastChange(null)
    }
  }

  // Reset the workspace
  const resetWorkspace = () => {
    setWorkspaceRows([])
    setActiveDataSet(null)
    setSwappedIndices({})
    setLastChange(null)
  }

  // Track a cell change for undo
  const trackCellChange = (rowIndex: number, colIndex: number, oldValue: number | null) => {
    setLastChange({
      rowIndex,
      colIndex,
      value: oldValue,
    })
  }

  return (
    <div className="w-full max-w-7xl">
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-1/3">
            <Tabs defaultValue="datasets" className="w-full">
              <TabsList className="w-full">
                <TabsTrigger value="datasets" className="flex-1">
                  Data Sets
                </TabsTrigger>
                <TabsTrigger value="guidance" className="flex-1">
                  Guidance
                </TabsTrigger>
              </TabsList>
              <TabsContent value="datasets" className="bg-muted p-4 rounded-lg mt-2">
                <h2 className="text-xl font-semibold mb-4">Data Sets</h2>
                <DataPanel dataSets={dataSets} />
              </TabsContent>
              <TabsContent value="guidance" className="bg-muted p-4 rounded-lg mt-2">
                <Tabs defaultValue="insertion">
                  <TabsList className="w-full">
                    <TabsTrigger value="insertion" className="flex-1">
                      Insertion Sort
                    </TabsTrigger>
                    <TabsTrigger value="bubble" className="flex-1">
                      Bubble Sort
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="insertion" className="mt-2">
                    <InsertionSortGuidance />
                  </TabsContent>
                  <TabsContent value="bubble" className="mt-2">
                    <BubbleSortGuidance />
                  </TabsContent>
                </Tabs>
              </TabsContent>
            </Tabs>
          </div>

          <div className="w-full md:w-2/3 bg-card p-4 rounded-lg border">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Sorting Workspace</h2>
              <div className="flex gap-2">
                <Button onClick={handleUndo} disabled={!lastChange} size="sm" variant="outline">
                  <Undo2 className="w-4 h-4 mr-1" />
                  Undo
                </Button>
                <Button onClick={addNewRow} disabled={workspaceRows.length === 0} size="sm">
                  Add Row
                </Button>
                <Button onClick={resetWorkspace} variant="destructive" size="sm">
                  Reset
                </Button>
              </div>
            </div>
            <SortingWorkspace
              rows={workspaceRows}
              swappedIndices={swappedIndices}
              setRows={setWorkspaceRows}
              trackCellChange={trackCellChange}
            />
          </div>
        </div>
      </DndContext>
    </div>
  )
}

