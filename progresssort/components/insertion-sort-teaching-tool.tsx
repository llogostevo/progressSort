"use client"

import { useState } from "react"
import { DndContext, type DragEndEvent, closestCenter } from "@dnd-kit/core"
import { DataPanel } from "./data-panel"
import { SortingWorkspace } from "./sorting-workspace"
import { GuidancePanel } from "./guidance-panel"
import { Button } from "@/components/ui/button"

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

export default function InsertionSortTeachingTool() {
  const [dataSets, setDataSets] = useState(initialDataSets)
  const [workspaceRows, setWorkspaceRows] = useState<(number | null)[][]>([])
  const [activeDataSet, setActiveDataSet] = useState<number[] | null>(null)
  const [showGuidance, setShowGuidance] = useState(false)
  const [swappedIndices, setSwappedIndices] = useState<Record<number, number[]>>({})

  // Handle drag end from data panel to workspace
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id.toString().startsWith("dataset-") && over.id === "workspace-dropzone") {
      const datasetIndex = Number.parseInt(active.id.toString().split("-")[1])
      if (workspaceRows.length === 0) {
        setWorkspaceRows([dataSets[datasetIndex]])
        setActiveDataSet(dataSets[datasetIndex])
      }
    }
  }

  // Add a new row to the workspace
  const addNewRow = () => {
    if (workspaceRows.length > 0) {
      // Create an empty row with the same length as the previous row
      const emptyRow = Array(workspaceRows[0].length).fill(null)
      setWorkspaceRows([...workspaceRows, emptyRow])
    }
  }

  // Reset the workspace
  const resetWorkspace = () => {
    setWorkspaceRows([])
    setActiveDataSet(null)
    setSwappedIndices({})
  }

  return (
    <div className="w-full max-w-7xl">
      <div className="flex flex-col md:flex-row gap-6">
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <div className="w-full md:w-1/3 bg-muted p-4 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Data Sets</h2>
            <DataPanel dataSets={dataSets} />
          </div>

          <div className="w-full md:w-2/3 bg-card p-4 rounded-lg border">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Sorting Workspace</h2>
              <div className="flex gap-2">
                <Button onClick={addNewRow} disabled={workspaceRows.length === 0} size="sm">
                  Add Row
                </Button>
                <Button onClick={resetWorkspace} variant="destructive" size="sm">
                  Reset
                </Button>
              </div>
            </div>
            <SortingWorkspace rows={workspaceRows} swappedIndices={swappedIndices} setRows={setWorkspaceRows} />
          </div>
        </DndContext>
      </div>

      <div className="mt-6">
        <Button onClick={() => setShowGuidance(!showGuidance)} variant="outline" className="w-full">
          {showGuidance ? "Hide Guidance" : "Show Guidance"}
        </Button>

        {showGuidance && <GuidancePanel />}
      </div>
    </div>
  )
}

