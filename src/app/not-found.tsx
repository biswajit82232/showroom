import { SiteFrame } from "@/components/SiteFrame";

export default function NotFound() {
  return (
    <SiteFrame>
      <h1 className="model-name">Not found</h1>
      <p className="lede">That page is not in the showroom.</p>
      <p className="back-row">
        <a href="/">All models</a>
      </p>
    </SiteFrame>
  );
}
