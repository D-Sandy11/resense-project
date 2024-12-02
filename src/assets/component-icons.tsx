import React from "react";

export const VERIFIED_ICON: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="9" r="6" fill="#2AA21A" />
    <path d="M7 9L8.5 10.5L12 7" stroke="white" strokeLinecap="round" />
  </svg>
);

// #97A3B6
export const NOT_VERIFIED_ICON: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="9" r="6" fill="#97A3B6" />
    <path d="M7 9L8.5 10.5L12 7" stroke="white" strokeLinecap="round" />
  </svg>
);

export const LOCK_ICON: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M14.7 7.5V8.2H9.7V7.5C9.7 6.11929 10.8193 5 12.2 5C13.5807 5 14.7 6.11929 14.7 7.5ZM7.7 7.5C7.7 5.01472 9.71472 3 12.2 3C14.6853 3 16.7 5.01472 16.7 7.5V8.2V8.41481C18.216 8.56533 19.4 9.8444 19.4 11.4V18C19.4 19.6569 18.0569 21 16.4 21H8C6.34315 21 5 19.6569 5 18V11.4C5 9.84439 6.184 8.56533 7.7 8.41481V8.2V7.5ZM14 14.7C14 15.6941 13.1941 16.5 12.2 16.5C11.2059 16.5 10.4 15.6941 10.4 14.7C10.4 13.7059 11.2059 12.9 12.2 12.9C13.1941 12.9 14 13.7059 14 14.7Z"
      fill="#97A3B6"
    />
  </svg>
);

export const UNLOCK_ICON: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8 8.39276C6.34315 8.39276 5 9.73591 5 11.3928V18C5 19.6568 6.34315 21 8 21H16.4083C18.0651 21 19.4083 19.6568 19.4083 18V11.3928C19.4083 9.73591 18.0651 8.39276 16.4083 8.39276H8ZM12.2041 16.4974C13.1988 16.4974 14.0052 15.6911 14.0052 14.6964C14.0052 13.7017 13.1988 12.8953 12.2041 12.8953C11.2095 12.8953 10.4031 13.7017 10.4031 14.6964C10.4031 15.6911 11.2095 16.4974 12.2041 16.4974Z"
      fill="#97A3B6"
    />
    <path
      d="M12.3163 4.71209C10 5 10.1501 7.19208 10 8.39277H16.8188V10.1152H7.81371C7.51353 8.31415 7.6336 4.44194 10.5153 3.36131C13.3969 2.28069 15.3559 3.89018 15.9184 4.71209C17 7 15 7.5 14.1173 5.61261C13.6962 4.71208 12.8263 4.71209 12.319 4.71209H12.3163Z"
      fill="#97A3B6"
    />
  </svg>
);
