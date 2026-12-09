import logo from "../assets/brand/gofreyra-vandret.svg.asset.json";
import styles from "../styles.css?url";
import neutralCss from "../neutral-public.css?inline";
import type { PublicAssets } from "./public-presentation";

export const publicAssets: PublicAssets = { logo: logo.url, styles, neutralCss };