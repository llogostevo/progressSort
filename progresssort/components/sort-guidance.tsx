import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function InsertionSortGuidance() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Insertion Sort Algorithm</CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="list-decimal pl-5 space-y-2 mb-4">
          <li>Start with the second element (index 1) and consider it as the "key".</li>
          <li>Compare the key with all elements in the sorted portion (elements to the left).</li>
          <li>
            If an element in the sorted portion is greater than the key, move that element one position to the right.
          </li>
          <li>Continue this process until you find the correct position for the key.</li>
          <li>Insert the key at this position.</li>
          <li>Repeat steps 1-5 for all elements from index 1 to n-1.</li>
        </ol>

        <Tabs defaultValue="pseudocode" className="mt-4">
          <TabsList className="w-full">
            <TabsTrigger value="pseudocode" className="flex-1">
              Pseudocode
            </TabsTrigger>
            <TabsTrigger value="pros-cons" className="flex-1">
              Pros & Cons
            </TabsTrigger>
            <TabsTrigger value="complexity" className="flex-1">
              Time Complexity
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pseudocode" className="mt-2">
            <div className="p-4 bg-muted rounded-md">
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
          </TabsContent>

          <TabsContent value="pros-cons" className="mt-2">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Advantages:</h3>
                <ul className="list-disc pl-5">
                  <li>Simple implementation</li>
                  <li>Efficient for small data sets</li>
                  <li>Adaptive - efficient for data that is already substantially sorted</li>
                  <li>Stable - does not change the relative order of elements with equal keys</li>
                  <li>In-place - only requires a constant amount O(1) of additional memory space</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Disadvantages:</h3>
                <ul className="list-disc pl-5">
                  <li>Inefficient for large data sets</li>
                  <li>Requires many element shifts for unsorted arrays</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Best Used With:</h3>
                <ul className="list-disc pl-5">
                  <li>Small data sets (less than ~1000 elements)</li>
                  <li>Nearly sorted data</li>
                  <li>When memory usage is a concern</li>
                  <li>Online algorithms (where data arrives one piece at a time)</li>
                </ul>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="complexity" className="mt-2">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Time Complexity:</h3>
                <ul className="list-disc pl-5">
                  <li>
                    <strong>Best Case:</strong> O(n) - when the array is already sorted
                  </li>
                  <li>
                    <strong>Average Case:</strong> O(n²)
                  </li>
                  <li>
                    <strong>Worst Case:</strong> O(n²) - when the array is sorted in reverse order
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Space Complexity:</h3>
                <ul className="list-disc pl-5">
                  <li>
                    <strong>O(1)</strong> - only requires a constant amount of additional memory
                  </li>
                </ul>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

export function BubbleSortGuidance() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Bubble Sort Algorithm</CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="list-decimal pl-5 space-y-2 mb-4">
          <li>Start at the beginning of the array.</li>
          <li>Compare adjacent elements. If the first is greater than the second, swap them.</li>
          <li>Move to the next pair of elements and repeat step 2.</li>
          <li>After reaching the end of the array, start again from the beginning.</li>
          <li>Repeat steps 1-4 until no more swaps are needed (array is sorted).</li>
        </ol>

        <Tabs defaultValue="pseudocode" className="mt-4">
          <TabsList className="w-full">
            <TabsTrigger value="pseudocode" className="flex-1">
              Pseudocode
            </TabsTrigger>
            <TabsTrigger value="pros-cons" className="flex-1">
              Pros & Cons
            </TabsTrigger>
            <TabsTrigger value="complexity" className="flex-1">
              Time Complexity
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pseudocode" className="mt-2">
            <div className="p-4 bg-muted rounded-md">
              <pre className="text-sm">
                {`swapped = true
while swapped:
  swapped = false
  for i = 1 to n-1:
    if arr[i-1] > arr[i]:
      swap(arr[i-1], arr[i])
      swapped = true`}
              </pre>
            </div>
          </TabsContent>

          <TabsContent value="pros-cons" className="mt-2">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Advantages:</h3>
                <ul className="list-disc pl-5">
                  <li>Very simple to understand and implement</li>
                  <li>Works well with small data sets</li>
                  <li>Stable - does not change the relative order of elements with equal keys</li>
                  <li>In-place - only requires a constant amount O(1) of additional memory space</li>
                  <li>Can detect if the list is already sorted</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Disadvantages:</h3>
                <ul className="list-disc pl-5">
                  <li>Very inefficient for large data sets</li>
                  <li>Performs many unnecessary comparisons and swaps</li>
                  <li>Generally performs worse than insertion sort</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Best Used With:</h3>
                <ul className="list-disc pl-5">
                  <li>Educational purposes (to understand sorting concepts)</li>
                  <li>Very small data sets</li>
                  <li>Data that is already nearly sorted</li>
                  <li>When simplicity is more important than efficiency</li>
                </ul>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="complexity" className="mt-2">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Time Complexity:</h3>
                <ul className="list-disc pl-5">
                  <li>
                    <strong>Best Case:</strong> O(n) - with optimization to detect if array is already sorted
                  </li>
                  <li>
                    <strong>Average Case:</strong> O(n²)
                  </li>
                  <li>
                    <strong>Worst Case:</strong> O(n²) - when the array is sorted in reverse order
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Space Complexity:</h3>
                <ul className="list-disc pl-5">
                  <li>
                    <strong>O(1)</strong> - only requires a constant amount of additional memory
                  </li>
                </ul>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

