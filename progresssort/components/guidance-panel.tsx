import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function GuidancePanel() {
  return (
    <Card className="mt-4">
      <CardHeader>
        <CardTitle>Insertion Sort Algorithm</CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="list-decimal pl-5 space-y-2">
          <li>Start with the second element (index 1) and consider it as the "key".</li>
          <li>Compare the key with all elements in the sorted portion (elements to the left).</li>
          <li>
            If an element in the sorted portion is greater than the key, move that element one position to the right.
          </li>
          <li>Continue this process until you find the correct position for the key.</li>
          <li>Insert the key at this position.</li>
          <li>Repeat steps 1-5 for all elements from index 1 to n-1.</li>
        </ol>

        <div className="mt-4 p-4 bg-muted rounded-md">
          <h3 className="font-semibold mb-2">Pseudocode:</h3>
          <pre className="text-sm">
            {`for i = 1 to n-1:
  key = arr[i]
  j = i - 1
  
  while j >= 0 and arr[j] > key:
    arr[j+1] = arr[j]
    j = j - 1
  
  arr[j+1] = key`}
          </pre>
        </div>

        <div className="mt-4">
          <h3 className="font-semibold mb-2">Time Complexity:</h3>
          <ul className="list-disc pl-5">
            <li>Best Case: O(n) - when the array is already sorted</li>
            <li>Average Case: O(n²)</li>
            <li>Worst Case: O(n²) - when the array is sorted in reverse order</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}

