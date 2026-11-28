// import { GameContainer } from "../components/GameContainer";

import { Layout } from "@/components/Layout/ui/Layout";
import { Router } from "./router/Router";

// export default function App() {
//   return (
//     <main
//       style={{
//         minHeight: "100svh",
//         background: "#090b10",
//         boxSizing: "border-box",
//         display: "grid",
//         placeItems: "center",
//         padding: "16px",
//       }}
//     >
//       <GameContainer />
//     </main>
//   );
// }

export default function App() {
  return (
    <main
      style={{
        minHeight: "100svh",
        background: "#090b10",
        // boxSizing: "border-box",
        // display: "grid",
        placeItems: "center",
        padding: "16px",
      }}
    >
      <Layout />
      <Router />
    </main>
  );
}
