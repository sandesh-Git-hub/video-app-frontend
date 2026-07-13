import { IMG_VERSION } from "../../utils/constants";

export default function Img({ src, alt = "" }) {
  const BASE_URL = process.env.REACT_APP_API_URL;
  return (
    <img src={BASE_URL + src + "?v=" + IMG_VERSION} alt={alt} loading="lazy" />
  );
}
