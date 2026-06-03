/* Synchronous => It refers to the traditional way of executing JS code, where each operation is performed in sequential & blocking manner. In other words, each line of code is executed one after the other, & the program will wait for each line of code for execution before moving on to next one. If an operation takes long time to complete, it can potentially slowdown the entire application making it less responsive. 

Asynchronous JS => allows certain operations to be executes independetnly from the main program flo, so they dont block the execution of other tasks. This is typically achieved using techniques like callbacks, promises and async/wait, which allow developers to handle asynchronous operations more efficiently
*/
//Synchronous code
myFunc = () => {
    console.log("Inside func");
  };
  console.log("Start");
  myFunc();
  console.log("End");
  //Asynchronous code
  console.log("Start");
  setTimeout(() => {
    console.log("Inside setTimeout");
  }, 2000);
  console.log("End");
  
  //callback hell
  callbackHell = (callback) => {
    setTimeout(() => {
      const data = "Inside (callbackHell) function";
      console.log(data);
      callback(data);
    }, 2000);
  };
  firstFunc = (data, callback) => {
    setTimeout(() => {
      const processedData = `${data} - Processed first`;
      console.log(`Inside firstFunc() function`);
      callback(processedData);
    }, 1000);
  };
  secondFunc = (data, callback) => {
    setTimeout(() => {
      const processedData = `${data} - Processed second`;
      console.log(`Inside secondFunc() function`);
      callback(processedData);
    }, 1500);
  };
  
  //callback hell
  // callbackHell((data) => {
  //     firstFunc(data, (processedData1) => {
  //         secondFunc(processedData1, (processedData2) => {
  //             console.log(`Final result of all functions : ${processedData2}`);
  //         });
  //     });
  // });
  
  //callback is not always asynchronous
  console.log("Start");
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  numbers.forEach((n) => {
    console.log(n);
  });
  
  //Practice Ques
  console.log("Start");
  getUserdataFromDB = (name, callback) => {
    setTimeout(() => {
      console.log(`Getting username`);
      callback(name);
    }, 2000);
  };
  getUserHobbies = (name, callback) => {
    setTimeout(() => {
      console.log("Getting user hobbies");
      const hobbies = ["Motorcycle riding", "Travelling", "Cooking"];
      callback(hobbies);
    }, 2000);
  };
  getUserdataFromDB("Heman Singh", (data) => {
    console.log(data);
    getUserHobbies(data, (hobby) => {
      console.log(hobby);
    });
  });
  console.log("End");
  
  /* Promise => Its an object representing the eventual completion or failure of an asynchronous operation.
  a JS promise code and calls to the consuming code. It canbe used to deal with Asynchronous operation in JS.
  3 States => Pending (initial state, not yet fulfilled or rejected) || Fulfilled/Resolved (promise completed) || Rejected (promise failed)
  
  Promise constructor =>
  Promise ---> If resolved => .then()  .finally
      |
      ↓
  If rejected => .then() .catch() .finally()
  //syntax`  
  new Promise((resolve, reject) => {
      //Async operations
      resolve(value)
      reject(error)
  })
  
  .then() => method used to handle the successful outcome of a promise in JS. It takes 2 arguments : (onFulfilled, onRejected)
  .catch() => method returns a promise & deals with rejected case only
  */
  checkNumber = (num) => {
    return new Promise((resolve, reject) => {
      if (num % 2 === 0) {
        resolve(`${num} is an even number.`);
      } else {
        reject(`${num} is an odd number.`);
      }
    });
  };
  
  const numToCheck = 1;
  checkNumber(numToCheck)
    .then((message) => {
      console.log(`Success : ${message}`);
    })
    .catch((error) => {
      console.log(`Error : ${error}`);
    });
  
  //refactoring practice ques
  fetchData = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data = "Inside fetchData() function";
        console.log(data);
        resolve(data);
      }, 2000);
    });
  };
  firstFunk = (data) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const processData = `processed data : ${data}`;
        console.log("Inside firstFunk() function");
        resolve(processData);
      }, 2000);
    });
  };
  secondFunk = (data) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const processData = `processed data : ${data}`;
        console.log("Inside secondFunk() function");
        resolve(processData);
      }, 1500);
    });
  };
  
  fetchData()
    .then((data) => firstFunk(data))
    .then((processData) => secondFunk(processData))
    .then((processData) =>
      console.log(`Final result of all functions with promises : ${processData}`)
    )
    .catch((error) => console.log(`Error : ${error}`));
  
//practice ques
console.log("Start");
getUserdataFromDatabase = (name) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Getting username");
      resolve(name);
    }, 2000);
  });
};
getUsersHobbies = (name) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log(`Getting ${name}'s hobbies`);
      const hobby = ["Motorcycle riding", "Travelling", "Cooking"];
      resolve(hobby);
    }, 2000);
  });
};
getUserdataFromDatabase("Heman Singh")
  .then((name) => getUsersHobbies(name))
  .then((hobby) => console.log(`${name}'s hobbies are : ${hobby}`))
  .catch((error) => console.log(`Error : ${error}`));
console.log("End");


/*
Async => is a special function that is designed to operate asynchronouly, meaning that it can perform tasks in the background while other code continues to execute, Async functions are marked with the async keyword.

await => The await operator is used to wait for a promise. It can only be used inside async functionwith regular JS code 
*/
console.log("start");
fetchDataFromServer = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
        resolve("user data retrieved from the server");
        }, 4000);
    });
}
async function getUserData() {
    try {
        const data = await fetchDataFromServer();
        console.log(data);
        console.log("Remaining tasks can be executed here");
    } catch(error) {
        console.log(error);
    }
}
getUserData();

//Refactoring callbackHell
callbackHelll = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const data = `Inside (callbackHelll) function`;
            console.log(data);
            resolve(data);
        }, 2000);
    });
}
firstFunkk = (data) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const processedData = `${data} : processed first.`;
            console.log("Inside firstFunkk() function");
            resolve(processedData)
        });
    });
}
secondFunkk = (data) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const processedData = `${data} : processed second.`;
            console.log("Inside secondFunkk() function");
            resolve(processedData);
        }, 1500);
    });
}
async function processedDataWithAsyncAwait() {
    try {
        const data = await callbackHelll();
        const processedData1 = await firstFunkk(data);
        const processedData2 = await secondFunkk(processedData1);
        console.log(`Finsl result of all functions with async/await : ${processedData2}`);
    } catch(error) {
        console.log(`Error : ${error}`);
    }
}

processedDataWithAsyncAwait();

async function showUserHobbies() {
  try {
    const name =  await getUserdataFromDatabase("Heman Singh");
    const hobby = await getUsersHobbies(name);
    console.log(hobby);
  } catch(error) {
    console.log(error);
  }
}
showUserHobbies();