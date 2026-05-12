import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";

// Lazy-load pages to keep initial bundle small
const MainMenu = lazy(() =>
  import("./components/MainMenu").then((m) => ({ default: m.MainMenu })),
);
const StoryMode = lazy(() =>
  import("./pages/StoryMode").then((m) => ({ default: m.StoryMode })),
);
const WeekDetail = lazy(() =>
  import("./pages/WeekDetail").then((m) => ({ default: m.WeekDetail })),
);
const GamePlay = lazy(() =>
  import("./pages/GamePlay").then((m) => ({ default: m.GamePlay })),
);
const FreePlay = lazy(() =>
  import("./pages/FreePlay").then((m) => ({ default: m.FreePlay })),
);
const Results = lazy(() =>
  import("./pages/Results").then((m) => ({ default: m.Results })),
);

const queryClient = new QueryClient();

// Loading fallback
function GameLoading() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "#050a1a" }}
    >
      <div
        className="pixel-text text-2xl"
        style={{
          color: "#00d4ff",
          textShadow: "0 0 10px rgba(0,212,255,0.6)",
          letterSpacing: "0.2em",
        }}
      >
        LOADING...
      </div>
    </div>
  );
}

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Suspense fallback={<GameLoading />}>
        <Outlet />
      </Suspense>
    </Layout>
  ),
});

// Routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: MainMenu,
});

const storyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/story",
  component: StoryMode,
});

const weekDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/story/$weekId",
  component: WeekDetail,
});

const gamePlayRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/play/$weekId/$songIndex",
  component: GamePlay,
});

const freePlayRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/freeplay",
  component: FreePlay,
});

const resultsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/results",
  component: Results,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  storyRoute,
  weekDetailRoute,
  gamePlayRoute,
  freePlayRoute,
  resultsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
