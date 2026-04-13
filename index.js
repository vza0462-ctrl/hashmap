class HashMap {
  constructor() {
    this.load_factor = 0.75;
    this.capacity = 16;
    this.size = 0;
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
  }
  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  set(key, value) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    for (let pair of bucket) {
      if (pair[0] === key) {
        pair[1] = value;
        return;
      }
    }
    bucket.push([key, value]);
    this.size++;
    if (this.size > this.capacity * this.load_factor) {
      this.resize();
    }
  }
  get(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    for (let pair of bucket) {
      if (pair[0] === key) {
        return pair[1];
      }
    }
    return null;
  }
  has(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    for (let pair of bucket) {
      if (pair[0] === key) {
        return true;
      }
    }
    return false;
  }
  remove(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket.splice(i, 1);
        this.size--;
        return true;
      }
    }
    return false;
    s;
  }
  lenght() {
    let len = 0;
    for (let b of this.buckets) {
      len = len + b.length;
    }
    return len;
  }
  clear() {
    this.capacity = 16;
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
    this.size = 0;
  }
  keys() {
    let keys = [];
    for (let bucket of this.buckets) {
      for (let pair of bucket) {
        keys.push(pair[0]);
      }
    }
    return keys;
  }
  values() {
    let val = [];
    for (let bucket of this.buckets) {
      for (let pair of bucket) {
        val.push(pair[1]);
      }
    }
    return val;
  }
  entries() {
    let entries = [];
    for (let bucket of this.buckets) {
      for (let [key, value] of bucket) {
        entries.push([key, value]);
      }
    }
    return entries;
  }
  resize() {
    const oldBucket = this.buckets;
    this.capacity = this.capacity * 2;
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
    this.size = 0;

    for (let bucket of oldBucket) {
      for (let [key, value] of bucket) {
        this.set(key, value);
      }
    }
  }
}
const test = new HashMap();

test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");
console.log("length: ", test.lenght());
console.log("length: ", test.entries());
console.log("length: ", test.remove("banana"));
console.log("length: ", test.entries());
console.log("get dog: ", test.get("dog"));
