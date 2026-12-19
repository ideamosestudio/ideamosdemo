import type {plans} from "./catalog";
import ServiceIcon from "../../components/ServiceIcon";

const artwork={cursor:"megaphone",capas:"home",bolsa:"bag",carrito:"cart"} as const;
export default function PlanIcon({art}:{art:(typeof plans)[number]["art"]}) {
  return <ServiceIcon name={artwork[art]} size={54}/>;
}
