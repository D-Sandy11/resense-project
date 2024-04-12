type SessionValue = string | number | boolean | object | null;

const setItem = (key: string, value: SessionValue): void => {
  try {
    const serializableState = JSON.stringify(value);
    sessionStorage.setItem(key, serializableState);
  } catch (error) {
    console.log("Error occurred while saving session data, Error Details:", error);
  }
};

const getItem = (key: string): SessionValue | null => {
  try {
    const serializableState = sessionStorage.getItem(key);
    if (serializableState) {
      return JSON.parse(serializableState) as SessionValue;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error occurred while fetching session data, Error Details:", error);
    return null;
  }
};

const clear = (): void => sessionStorage.clear();

export default {
  setItem,
  getItem,
  clear,
};
