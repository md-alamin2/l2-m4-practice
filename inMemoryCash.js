// Problem Statement;

// implement a simple in-memory cache for an "expensive" function (like a database query or api call)
// the goal is to store the result of a function call so that if the same call is made again,
// the result is returned from the cache instead of running the expensive function.

const dataCache = new Map();

const expensiveFunction = (id) => {
  console.log("Ran the expensive task for: ", id);

  return {
    id,
    data: `Some data for id: ${id}`,
    timestamp: new Date().getTime(),
  };
};

const getData = (id) => {
  if (dataCache.has(id)) {
    console.log("Cache hit for id", id);
    return dataCache.get(id);
  }

  console.log("Cache miss for id", id);
  const result = expensiveFunction(id);
  dataCache.set(id, result);
  return result;
};

console.log(dataCache)
console.log(getData(123))
console.log(dataCache)
console.log(getData(123)); // should return from cache
