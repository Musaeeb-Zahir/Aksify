export const saveStateToLocalStorage = (state) => {
  try {
    const registerState = JSON.stringify(state);
    localStorage.setItem("registeredState", registerState);
  } catch (error) {
    console.log("LocalStorage mein state save nahi ho sakta", error);
  }
};

export const getStateFromLocalStorage = () => {
  try {
    const getRegisteredState = localStorage.getItem("registeredState");
    if (getRegisteredState === null) {
      return undefined;
    }
    return JSON.parse(getRegisteredState);
  } catch (error) {
    console.log(error);
    return [];
  }
};
