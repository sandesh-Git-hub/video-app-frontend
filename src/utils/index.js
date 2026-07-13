export const getMovieDuration = (duration) => {
  const hours = Math.floor(duration / 3600);
  const minutes = Math.floor((duration % 3600) / 60);
  return `${hours}h ${minutes}m`;
};

export const clientScreenSize = () => {
  const windowWidth = window.innerWidth;

  if (windowWidth <= 480) {
    return "sm";
  }

  if (windowWidth <= 768) {
    return "md";
  }

  return "lg";
};
