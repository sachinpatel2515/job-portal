
import { lazy, Suspense } from "react";

import { Routes, Route } from "react-router-dom";

import PageLoader from "../components/common/PageLoader";


// Lazy-loaded pages
const Home = lazy(() => import("../pages/Home"));

const Jobs = lazy(() => import("../pages/Jobs"));

const About = lazy(() => import("../pages/About"));

const JobDetails = lazy(() =>
  import("../pages/JobDetails")
);

const Companies = lazy(() =>
  import("../pages/Companies")
);

const CompanyDetails = lazy(() =>
  import("../pages/CompanyDetails")
);

const SavedJobs = lazy(() =>
  import("../pages/SavedJobs")
);

const Login = lazy(() => import("../pages/Login"));

const Register = lazy(() =>
  import("../pages/Register")
);

const ForgotPassword = lazy(() =>
  import("../pages/ForgotPassword")
);

const Dashboard = lazy(() =>
  import("../pages/Dashboard")
);

const NotFound = lazy(() =>
  import("../pages/NotFound")
);

function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/jobs" element={<Jobs />} />

        <Route
          path="/jobs/:id"
          element={<JobDetails />}
        />

        <Route
          path="/companies"
          element={<Companies />}
        />

        <Route
          path="/companies/:slug"
          element={<CompanyDetails />}
        />

        <Route
          path="/saved-jobs"
          element={<SavedJobs />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />

      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
