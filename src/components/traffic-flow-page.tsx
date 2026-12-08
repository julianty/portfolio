import { Helmet } from "react-helmet-async";

const PAGE_URL = "https://alexanderjulianty.com/projects/TrafficFlowEstimator";
const PAGE_TITLE = "Traffic Flow Estimator — Alexander Julian Ty";
const PAGE_DESCRIPTION =
  "A vehicle counter built with classical computer vision in C++17, with hand-written BFS labeling, heap-based NMS and union-find grouping, graded against footage I shot and counted by hand.";

export default function TrafficFlowPage() {
  return (
    <>
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
        <meta name="twitter:card" content="summary" />
      </Helmet>
      <h1>Traffic Flow Estimator</h1>
    </>
  );
}
