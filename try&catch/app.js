// In JS, try & catch are keywords used to implement error handling. Error handling is essential when writing code to gracefully handle unexpected errors & exceptions that may occur during program execution. The try & catch blocks work together to enable developers to catch and handle errors, preventing them from crashing the entire application.

parseJSON = (jsonStr) => {
    try {
        return JSON.parse(jsonStr);    
    } catch(err) {
        console.log(`Error occured while parsing JSON : ${err.message}`);
        // If you want to log error
        //console.error(`Error occured while parsing JSON : ${err.message}`);
        return null;
    }
}
const validJSON = '{"name" : "HEMAN","age" : 22}';
const invalidJSON = '{"name" : "HEMAN","age" : 22,}';

const res1 = parseJSON(validJSON);
console.log(res1);
const res2 = parseJSON(invalidJSON);
console.log(res2);