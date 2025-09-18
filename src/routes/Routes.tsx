import Main from "@/components/layouts/Main";
import {
  Route,
  Routes,
  BrowserRouter,
  type BrowserRouterProps,
} from "react-router";

interface AppRouterProps {
  Router?: React.ComponentType<BrowserRouterProps>;
}


const AppRoutes: React.FC<AppRouterProps> = ({ Router = BrowserRouter }) => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Main />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
