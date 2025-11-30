/***
 * a function sort an array from 
smallest to largest. Let’s write a function to ind the smallest element 
in an array
 */
function findSmallest(arr: number[]): number {
  let smallest = arr[0]
  let smallestIndex = 0
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < smallest) {
      smallest = arr[i]
      smallestIndex = i
    }
  }
  return smallestIndex
}

/** use findSmallest function to write selectionSort */
function selectionSort(arr: number[]) {
  const newArr = []
  const length = arr.length
  for (let i = 0; i < length; i++) {
    const smallest = findSmallest(arr)
    newArr.push(arr.splice(smallest, 1)[0])
  }
  return newArr
}

console.log(selectionSort([5, 3, 6, 2, 10]))
