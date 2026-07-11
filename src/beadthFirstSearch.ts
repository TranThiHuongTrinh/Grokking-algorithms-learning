/**
 * Problem:
 * Given a social network graph, determine whether there is a mango seller
 * that can be reached starting from a specific person.
 *
 * Graph representation:
 * - Each key is a person.
 * - The value is a list of that person's direct connections (neighbors).
 *
 * Example:
 *
 *           you
 *        /   |    \
 *    alice  bob  claire
 *      |     |    /   \
 *    peggy anuj thom jonny
 *
 * Requirement:
 * - Starting from "you", search through the network.
 * - Return true immediately when the first mango seller is found.
 * - Otherwise return false.
 *
 * Why BFS?
 * BFS explores the graph level by level:
 *
 * Level 0: you
 * Level 1: alice, bob, claire
 * Level 2: peggy, anuj, thom, jonny
 *
 * Since BFS visits all nodes at the current level before moving to the next,
 * the first seller found is guaranteed to be the closest seller.
 */
const graph: Record<string, string[]> = {
  you: ['alice', 'bob', 'claire'],
  bob: ['anuj', 'peggy'],
  alice: ['peggy'],
  claire: ['thom', 'jonny'],
  anuj: [],
  peggy: [],
  thom: [],
  jonny: []
}

/**
 * Business rule:
 * A mango seller is identified by a name ending with 'm'.
 */
function personIsSeller(name: string): boolean {
  return name.endsWith('m')
}

/**
 * Performs Breadth-First Search (BFS).
 *
 * Algorithm:
 * 1. Add all direct neighbors of the starting person to the queue.
 * 2. Remove the first person from the queue.
 * 3. If that person is a mango seller, stop and return true.
 * 4. Otherwise, enqueue all of that person's neighbors.
 * 5. Mark the current person as visited.
 * 6. Repeat until the queue is empty.
 *
 * Time Complexity:
 * O(V + E)
 *
 * Space Complexity:
 * O(V)
 */
function search(name: string): boolean {
  /**
   * Queue used by BFS.
   * FIFO ensures nodes are processed level by level.
   */
  const queue: string[] = [...graph[name]]

  /**
   * Tracks visited people.
   *
   * Using Set provides O(1) average lookup time,
   * which is more efficient than Array.includes() (O(n)).
   */
  const visited = new Set<string>()

  while (queue.length > 0) {
    /**
     * Dequeue the next person to visit.
     */
    const person = queue.shift()!

    /**
     * Skip if this person has already been processed.
     */
    if (visited.has(person)) {
      continue
    }

    /**
     * Target found.
     */
    if (personIsSeller(person)) {
      console.log(`${person} is a mango seller!`)
      return true
    }

    /**
     * Enqueue all neighbors to be visited later.
     */
    queue.push(...graph[person])

    /**
     * Mark as visited to prevent revisiting
     * and avoid infinite loops in cyclic graphs.
     */
    visited.add(person)
  }

  /**
   * No reachable mango seller found.
   */
  return false
}

search('you')
