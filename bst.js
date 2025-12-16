class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

class Tree {
    constructor(arr) {
        this.root = this.buildTree(arr);
    }

    find(value) {
        let currentNode = this.root;
        while(currentNode && value != currentNode.data){
            if(value < currentNode.data){
                currentNode = currentNode.left;
            }
            else {
                currentNode = currentNode.right;
            }
        }
        return currentNode;
    }

    insert (value) {
        let currentNode = this.root;
        let positionFound = false;
        while(!positionFound){
            if(value < currentNode.data){
                if(currentNode.left){
                    currentNode = currentNode.left;
                }
                else {
                    currentNode.left = new Node(value);
                    positionFound = true;
                }
            }
            else{
                if(currentNode.right){
                    currentNode = currentNode.right;
                }
                else {
                    currentNode.right = new Node(value);
                    positionFound = true;
                }
            }
        }
    }

    deleteItem (value) {
        let currentNode = this.root;
        let parentNode = null;

        let positionFound = false;
        while(!positionFound){
            if(currentNode == null){
                return;
            }
            if(value == currentNode.data){
                positionFound = true;
            }
            else if(value < currentNode.data){
                parentNode = currentNode
                currentNode = currentNode.left;
            }
            else if(value > currentNode.data){
                parentNode = currentNode
                currentNode = currentNode.right;
            }
        }
        
        const replaceChild = (parent, newChild) => {
            if(!parent){
                this.root = newChild;
            }
            else if(parent.left === currentNode){
                parent.left = newChild;
            }
            else{
                parent.right = newChild;
            }
        };

        if(!currentNode.left && !currentNode.right){
            replaceChild(parentNode, null);
        }
        else if(!currentNode.left){
            replaceChild(parentNode, currentNode.right);
        }
        else if(!currentNode.right){
            replaceChild(parentNode, currentNode.left);
        }
        else{
            let successor = currentNode.right;
            let successorParent = currentNode;
            while(successor.left){
                successorParent = successor;
                successor = successor.left;
            }
            currentNode.data = successor.data;
            replaceChild(successorParent, successor.right);
        }
    }

    levelOrderForEach(callback){
        if(!callback){
            throw new Error("Must pass a callback to levelOrderForEach");
        }
        const queue = [];
        queue.push(this.root);
        while(queue[0]){
            const currentNode = queue.shift();
            queue.push(currentNode.left);
            queue.push(currentNode.right);
            callback(currentNode);
        }
    }

    inOrderForEach(callback){
        if(!callback){
            throw new Error("Must pass a callback to inOrderForEach");
        }
        const recur = (node, callback) => {
            if(!node){
                return;
            }
            recur(node.left, callback);
            callback(node);
            recur(node.right, callback);
        };
        recur(this.root, callback);
    }

    preOrderForEach(callback){
        if(!callback){
            throw new Error("Must pass a callback to preOrderForEach");
        }
        const recur = (node, callback) => {
            if(!node){
                return;
            }
            callback(node);
            recur(node.left, callback);
            recur(node.right, callback);
        }
        recur(this.root, callback);
    }

    postOrderForEach(callback){
        if(!callback){
            throw new Error("Must pass a callback to postOrderForEach");
        }
        const recur = (node, callback) => {
            if(!node){
                return;
            }
            recur(node.left, callback);
            recur(node.right, callback);
            callback(node);
        }
        recur(this.root, callback);
    }

    height(value){
        let node = this.find(value);
        if(!node){
            return null;
        }
        const recur = (node) => {
            if(!node){
                return -1;
            }
            const rightHeight = recur(node.right) + 1;
            const leftHeght = recur(node.left) + 1;
            return Math.max(rightHeight, leftHeight);
        }
        return recur(node);
    }

    depth(value){
        let currentNode = this.root;
        let depth = 0;
        while(currentNode){
            if(currentNode.data == value){
                return depth;
            }
            if(value < currentNode.data){
                currentNode = currentNode.left;
            } else {
                currentNode = currentNode.right;
            }
            depth++;
        }
        return null;
    }

    isBalanced() {
        const recur = (node) => {
            if (!node) return 0;
            const leftHeight = recur(node.left);
            if (leftHeight == -1) return -1;
            const rightHeight = recur(node.right);
            if (rightHeight == -1) return -1;
            if (Math.abs(leftHeight - rightHeight) > 1) return -1;
            return Math.max(leftHeight, rightHeight) + 1;
        };
        return recur(this.root) !== -1;
    }

    rebalance(){
        const arr = [];
        tree.inOrderForEach(node => arr.push(node.data));
        this.root = this.buildTree(arr);
    }
    
    buildTree (arr) {
        if (!arr.length) return null;
        arr = [...new Set(arr)].sort((a, b) => a - b);
        const mid = Math.floor(arr.length / 2);
        let root = new Node(arr[mid]);
        root.left = this.buildTree(arr.slice(0, mid));
        root.right = this.buildTree(arr.slice(mid + 1));
        return root;
    }
}



const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  }
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }
};

const arr = [];
for(let i = 0; i < 100; i++){
    arr.push(Math.floor(Math.random() * 100));
}
const tree = new Tree(arr);
prettyPrint(tree.root);
const balancedOne = tree.isBalanced();
console.log(`Is tree balanced: ${balancedOne}`);
tree.levelOrderForEach(node => console.log(` ${node.data} `));
tree.inOrderForEach(node => console.log(` ${node.data} `));
tree.preOrderForEach(node => console.log(` ${node.data} `));
tree.postOrderForEach(node => console.log(` ${node.data} `));
for(let i = 0; i < 10; i++){
    tree.insert(Math.floor(Math.random() * 100) + 100);
}
const balancedTwo = tree.isBalanced();
console.log(`Is tree balanced: ${balancedTwo}`);
tree.rebalance();
const balancedThree = tree.isBalanced();
console.log(`Is tree balanced: ${balancedThree}`);
tree.levelOrderForEach(node => console.log(` ${node.data} `));
tree.inOrderForEach(node => console.log(` ${node.data} `));
tree.preOrderForEach(node => console.log(` ${node.data} `));
tree.postOrderForEach(node => console.log(` ${node.data} `));








