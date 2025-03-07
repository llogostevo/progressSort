"use client"

import { useDraggable } from "@dnd-kit/core"
import { CSS } from "@dnd-kit/utilities"
import { Card, CardContent } from "@/components/ui/card"

interface DataPanelProps {
  dataSets: number[][]
}

export function DataPanel({ dataSets }: DataPanelProps) {
  return (
    <div className="space-y-4">
      {dataSets.map((dataSet, index) => (
        <DraggableDataSet key={index} dataSet={dataSet} index={index} />
      ))}
    </div>
  )
}

interface DraggableDataSetProps {
  dataSet: number[]
  index: number
}

function DraggableDataSet({ dataSet, index }: DraggableDataSetProps) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: `dataset-${index}`,
  })

  const style = {
    transform: CSS.Translate.toString(transform),
    cursor: "grab",
    touchAction: "none",
  }

  return (
    <Card ref={setNodeRef} style={style} className="cursor-grab active:cursor-grabbing" {...attributes} {...listeners}>
      <CardContent className="p-3">
        <div className="flex flex-wrap gap-2">
          {dataSet.map((num, i) => (
            <div
              key={i}
              className="w-10 h-10 flex items-center justify-center bg-background border rounded-md font-medium"
            >
              {num}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

