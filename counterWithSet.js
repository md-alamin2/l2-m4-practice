//Problem Statement
//You are given two large arrays, listA and listB. Each array contains user objects.
//A user object is guaranteed to have a unique id property (a string) and may contain other data, such as a name.
//Your task is to write an efficient function that takes both lists as input
//and returns the total count of users that are present in both lists.
//! Do not change anything in data setup part
// ----Data setup block----
const USER_COUNT = 50000;
let usersA = [];
let usersB = [];
const createUser = (id) => ({ id: `user_id ${id}`, name: `User ${id}` });

for (let i = 0; i < USER_COUNT; i++) {
  usersA.push(createUser(i));
  usersB.push(createUser(i + 25000));
}

//---------Data setup block--..----
// -- ALGORITHMS --- //

const commonFriendsSlow = (usersA, usersB) => {
  const startTime = performance.now();

  const commonFriends = [];

  //! o(n^2)
  usersA.forEach((userA) => {
    // * o(n)
    usersB.forEach((userB) => {
      if (userA.id === userB.id) {
        commonFriends.push(userA);
      }
    });
  });

  const endTime = performance.now();

  return { count: commonFriends.length, time: endTime - startTime };
};

// console.log(commonFriendsSlow(usersA, usersB));

const commonFriendsFast = (usersA, usersB) => {
  const startTime = performance.now();

  const commonFriends = [];

  // *o(n)
  const usersAId = new Set(usersA.map((user) => user.id));

  // *o(n)
  usersB.forEach((userB) => {
    // *o(1)
    if (usersAId.has(userB.id)) {
      commonFriends.push(userB);
    }
  });

  const endTime = performance.now();

  return { count: commonFriends.length, time: endTime - startTime };
};

console.log(commonFriendsFast(usersA, usersB));
