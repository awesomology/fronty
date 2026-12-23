import { createContext, useContext } from 'react'

const ErrorContext = createContext();

export function ErrorProvider({ children }) {
  /**
   * Use this helper function in the catch block of an api call
   * 
   * @param {object} err The error object from a failed api call
   * @param {string} fallback The fallback string to display if the endpoint doesn't return a message but responded with an error
   * 
   * @example
   * catch (err) {
   *   console.log(getErrorMessage(err, "A fallback error"))
   * }
   * @returns {string}
   */
  const getErrorMessage = (err, fallback) => {
    if (!err.response) {
      // Backend is down, no internet, CORS, timeout
      if (err.code === "ECONNABORTED") return "Request timed out. Please refresh and try again.";
      return "Server is not running. Please try again later.";
    }
    if (err.response?.status === 429) return "Too many requests. Try again later."
    // Backend responded with an error, but no message in body
    return fallback;
  };

  const value = {
    getErrorMessage
  }
  return (
    <ErrorContext.Provider value={value}>
      {children}
    </ErrorContext.Provider>
  )
}

export function useError() {
  const context = useContext(ErrorContext);
  if (!context) {
    throw new Error('useError must be used within an ErrorProvider');
  }
  return context;
}

export default ErrorContext