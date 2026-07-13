import client from "./request";

export const login = (userObj, onLoginSuccess, onLoginFailed) => {
  return client
    .post("/login", userObj)
    .then((res) => {
      const { userInfo } = res?.data || {};
      if (userInfo) {
        onLoginSuccess(userInfo);
      }
    })
    .catch((error) => {
      let errorMsg = "";
      // Executes if status is 4xx, 5xx, or network fails
      if (error.response) {
        // 1. The server responded with a status code outside the 2xx range
        console.error("Status Code:", error.response.status);
        console.error("Error Data from Backend:", error.response.data);
        errorMsg = error.response.data?.message;
      } else if (error.request) {
        // 2. The request was made but no response was received (Network / CORS issue)
        console.error("No response received:", error.request);
        errorMsg = "No response received";
      } else {
        // 3. Something happened in setting up the request that triggered an Error
        console.error("Config Error:", error.message);
        errorMsg = error.message;
      }
      onLoginFailed(errorMsg);
    });
};

export const logout = (onLogoutSuccess) => {
  return client
    .post("/logout")
    .then((res) => {
      const { isUserLogout } = res?.data || {};
      if (isUserLogout) {
        onLogoutSuccess(isUserLogout);
      }
    })
    .catch((error) => {
      console.error("Error:", error.message);
      window.location.href = "/error";
    });
};

export const getUserInfo = () => {
  return client.get("/authme").then((res) => {
    return res.data.userInfo;
  });
};

export const getMovies = () => {
  return client
    .get("/getmovies")
    .then((res) => {
      return res.data;
    })
    .catch((error) => {
      console.error("Error:", error);
      return [];
    });
};

export const getTrendingMovies = () => {
  return client
    .get("/gettrendingmovies")
    .then((res) => {
      return res.data;
    })
    .catch((error) => {
      console.error("Error:", error);
      return [];
    });
};

export const getSimilarMovies = (movieData) => {
  const { contentId, genres } = movieData;
  return client
    .post("/getsimilarmovies", { contentId, genres })
    .then((res) => {
      return res.data;
    })
    .catch((error) => {
      console.error("Error:", error);
      return [];
    });
};

export const getSearchMovie = (searchString) => {
  return client
    .get("/getSearchMovie", { params: { searchString } })
    .then((res) => {
      return res.data;
    })
    .catch((error) => {
      console.error("Error:", error);
      return [];
    });
};
