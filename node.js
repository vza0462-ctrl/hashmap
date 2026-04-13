class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

function prettyPrint(node, prefix = "", isLeft = true) {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
}

class Tree {
  constructor(array) {
    this.root = this.buildTree(array);
  }

  buildTree(array) {
    // remove duplicate + sort
    const sorted = [...new Set(array)].sort((a, b) => a - b);

    return this.build(sorted, 0, sorted.length - 1);
  }

  build(arr, start, end) {
    if (start > end) return null;

    const mid = Math.floor((start + end) / 2);
    const root = new Node(arr[mid]);

    root.left = this.build(arr, start, mid - 1);
    root.right = this.build(arr, mid + 1, end);

    return root;
  }
  insert(value, root = this.root) {
    if (!root) {
      return new Node(value);
    }
    if (value < root.data) {
      root.left = this.insert(value, root.left);
    } else if (value > root.data) {
      root.right = this.insert(value, root.right);
    }
    return root;
  }
  find(value, root = this.root) {
    if (!root) {
      return null;
    }
    if (value === root.data) {
      return root;
    } else if (value < root.data) {
      return this.find(value, root.left);
    } else if (value > root.data) {
      return this.find(value, root.right);
    }
  }
  remove(value, root = this.root) {
    if (!root) {
      return null;
    }
    if (value > root.data) {
      root.right = this.remove(value, root.right);
    } else if (value < root.data) {
      root.left = this.remove(value, root.left);
    } else {
      if (!root.left && !root.right) {
        return null;
      }
      if (!root.left) return root.right;
      if (!root.right) return root.left;
      //case 3 two child
      console.log("root3: ", root);
      if (root.left && root.right) {
        let nodeMin = this.getMin(root.right);
        root.data = nodeMin.data;
        root.right = this.remove(value, root.right);
      }
    }
  }
  getMin(node) {
    while (node.left) {
      node = node.left;
    }
    return node;
  }
}

const tree = new Tree([10, 5, 20, 3, 7, 15, 30, 34, 8, 4, 9]);

// tree.insert(17);
// console.log(tree.insert(8));
// console.log(tree.find(5));

// tree.delete(4);

// console.log(tree.inOrder()); // sorted
// console.log(tree.preOrder());

// tree.levelOrder((node) => console.log(node.data));

// console.log(tree.isBalanced());
// console.log(tree.root);
prettyPrint(tree.root);
console.log(tree.remove(30));
prettyPrint(tree.root);
