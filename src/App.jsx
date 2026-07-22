import {useState} from "react";
import axios from "axios";
// const url = "https://dummyjson.com/quotes/random";
const url = import.meta.env.VITE_QUOTE_API_URL;
console.log(url)
const App = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [data, setData] = useState();
//  console.log(data)

  return (
    <div className="bg-(--primary-bg-color) h-full w-full p-6">
      <h1 className="font-bold w-fit mx-auto flex text-center">Quote of the day!</h1>
      <div className="h-20 mt-10">
      {isError && 'error'}
      {isLoading && 'loading....'}
      {isError || isLoading || !data || 
      <>      
      <h2 className="">"{data.quote}"</h2>
      <p className="italic font-light">~{data.author}</p>
      </>}
      </div>
      <div className="w-full flex justify-end">
      <button
          type="button"
          className="mt-10 px-6 py-2 bg-(--primary-btn-color) cursor-pointer rounded-md text-white flex justify-end"
          onClick={() => handleQuotes(url, setIsLoading, setIsError ,setData)}
        >
          Next Quote
        </button>
      </div>
      </div>
  );
};
export default App;
function handleQuotes(url, setIsLoading, isError , setData) {
//  setData(getQuotes(url, setIsLoading, isError).then(res=> res));
getQuotes(url, setIsLoading, isError).then(res=> setData(res.data));
}
async function getQuotes(url, setIsLoading, isError) {
  try {
    setIsLoading(true);
    const response = await axios.get(url);
    setIsLoading(false);
    return response;
  } catch (error) {
    isError(true);
    console.log(error);
    setIsLoading(false);
    return error;
  }
}