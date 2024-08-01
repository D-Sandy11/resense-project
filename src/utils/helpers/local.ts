const setItem = (key: string, value: unknown) => {
  try {
    const serializableState = JSON.stringify(value);
    sessionStorage.setItem(key, serializableState);
  } catch (error) {
    console.log("Error occurred while saving session data, Error Details:", error);
  }
};

const getItem = (key: string) => {
  try {
    const serializableState = sessionStorage.getItem(key);
    if (serializableState) {
      return JSON.parse(serializableState);
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error occurred while fetching session data, Error Details:", error);
    return null;
  }
};

const removeItem = (key: string) => {
  sessionStorage.removeItem(key);
};

const clear = (): void => sessionStorage.clear();

export default {
  setItem,
  getItem,
  removeItem,
  clear,
};
