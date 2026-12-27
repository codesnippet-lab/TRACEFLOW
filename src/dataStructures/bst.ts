export interface BSTNode {
  id: number;
  value: number;
  left: BSTNode | null;
  right: BSTNode | null;
}

export interface PositionedBSTNode {
  id: number;
  value: number;
  x: number;
  y: number;
  parentX: number | null;
  parentY: number | null;
  depth: number;
}

let nextNodeId = 1;

export function createBSTNode(value: number): BSTNode {
  return { id: nextNodeId++, value, left: null, right: null };
}

export function cloneBST(node: BSTNode | null): BSTNode | null {
  if (!node) return null;
  return {
    id: node.id,
    value: node.value,
    left: cloneBST(node.left),
    right: cloneBST(node.right),
  };
}

export function insertBST(root: BSTNode | null, value: number): { root: BSTNode; path: number[]; duplicate: boolean } {
  const path: number[] = [];
  if (!root) {
    const created = createBSTNode(value);
    return { root: created, path: [created.id], duplicate: false };
  }
  const cloned = cloneBST(root)!;
  let curr: BSTNode = cloned;
  while (true) {
    path.push(curr.id);
    if (value === curr.value) {
      return { root: cloned, path, duplicate: true };
    }
    if (value < curr.value) {
      if (!curr.left) {
        const created = createBSTNode(value);
        curr.left = created;
        path.push(created.id);
        return { root: cloned, path, duplicate: false };
      }
      curr = curr.left;
    } else {
      if (!curr.right) {
        const created = createBSTNode(value);
        curr.right = created;
        path.push(created.id);
        return { root: cloned, path, duplicate: false };
      }
      curr = curr.right;
    }
  }
}

export function searchBST(root: BSTNode | null, target: number): { foundId: number | null; path: number[] } {
  const path: number[] = [];
  let curr = root;
  while (curr) {
    path.push(curr.id);
    if (curr.value === target) {
      return { foundId: curr.id, path };
    }
    curr = target < curr.value ? curr.left : curr.right;
  }
  return { foundId: null, path };
}

export function traverseInorder(root: BSTNode | null): { ids: number[]; values: number[] } {
  const ids: number[] = [];
  const values: number[] = [];
  const dfs = (n: BSTNode | null) => {
    if (!n) return;
    dfs(n.left);
    ids.push(n.id);
    values.push(n.value);
    dfs(n.right);
  };
  dfs(root);
  return { ids, values };
}

export function traversePreorder(root: BSTNode | null): { ids: number[]; values: number[] } {
  const ids: number[] = [];
  const values: number[] = [];
  const dfs = (n: BSTNode | null) => {
    if (!n) return;
    ids.push(n.id);
    values.push(n.value);
    dfs(n.left);
    dfs(n.right);
  };
  dfs(root);
  return { ids, values };
}

export function traversePostorder(root: BSTNode | null): { ids: number[]; values: number[] } {
  const ids: number[] = [];
  const values: number[] = [];
  const dfs = (n: BSTNode | null) => {
    if (!n) return;
    dfs(n.left);
    dfs(n.right);
    ids.push(n.id);
    values.push(n.value);
  };
  dfs(root);
  return { ids, values };
}

export function layoutBST(root: BSTNode | null, width = 760, levelHeight = 78): PositionedBSTNode[] {
  const nodes: PositionedBSTNode[] = [];
  const walk = (
    node: BSTNode | null,
    depth: number,
    minX: number,
    maxX: number,
    parentX: number | null,
    parentY: number | null
  ) => {
    if (!node) return;
    const x = (minX + maxX) / 2;
    const y = 44 + depth * levelHeight;
    nodes.push({ id: node.id, value: node.value, x, y, parentX, parentY, depth });
    walk(node.left, depth + 1, minX, x, x, y);
    walk(node.right, depth + 1, x, maxX, x, y);
  };
  walk(root, 0, 28, width - 28, null, null);
  return nodes;
}

export function buildSampleBST(): BSTNode {
  let root: BSTNode | null = null;
  for (const v of [50, 30, 70, 20, 40, 60, 80]) {
    root = insertBST(root, v).root;
  }
  return root!;
}
