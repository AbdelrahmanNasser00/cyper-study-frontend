import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import Layout from "./Layout";
import GuestRoute from "./components/GuestRoute";
import ProtectedRoute from "./components/ProtectedRoute";
import LoadingSpinner from "./components/common/loadingSpinner";
import { Toaster } from "@/components/ui/sonner";
import { selectIsInstructor } from "@/store/Slices/authSlice";
import { StatsProvider } from "./context/statsContext";

// Route-level code splitting
const Home = lazy(() => import("./pages/Home/Home"));
const Login = lazy(() => import("./pages/Auth/login/Login"));
const Register = lazy(() => import("./pages/Auth/register/Register"));
const AllCourses = lazy(() => import("./pages/courses/AllCourses"));
const Courses = lazy(() => import("./pages/courses/Courses"));
const Categories = lazy(() => import("./pages/Categories/Categories"));
const CourseDetails = lazy(() => import("./pages/CourseDetails/CourseDetails"));
const Lesson = lazy(() => import("./pages/Lesson/Lesson"));
const WishList = lazy(() => import("./pages/WishList"));
const Cart = lazy(() => import("./components/common/Cart"));
const AboutUs = lazy(() => import("./pages/AboutUs/AboutUs"));
const JoinUs = lazy(() => import("./pages/JoinUs/JoinUs"));
const InfoPage = lazy(() => import("./pages/InfoPage"));
const PaymentSuccess = lazy(() => import("./pages/payment/PaymentSuccess"));
const PaymentFailed = lazy(() => import("./pages/payment/PaymentFailed"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Student & Profile
const StudentDashboard = lazy(() =>
  import("./pages/StudentDashboard/StudentDashboard")
);
const Certificate = lazy(() => import("./pages/certificate/Certificate"));
const Profile = lazy(() => import("./pages/Profile/Profile"));
const ProfileDetails = lazy(() =>
  import("./pages/Profile/Components/ProfileDetails")
);
const ProfileSecurity = lazy(() =>
  import("./pages/Profile/Components/ProfileSecurity")
);

// Instructor Portal
const InstructorLayout = lazy(() =>
  import("./pages/InstructorDashboard/InstructorLayout")
);
const InstructorDashboard = lazy(() =>
  import("./pages/InstructorDashboard/InstructorDashboard")
);
const MyCourses = lazy(() => import("./pages/InstructorDashboard/MyCourses"));
const Earnings = lazy(() => import("./pages/InstructorDashboard/Earnings"));
const Coupons = lazy(() => import("./pages/InstructorDashboard/Coupons"));
const CreateCoupon = lazy(() =>
  import("./pages/InstructorDashboard/components/CreateCoupon")
);
const EditCoupon = lazy(() =>
  import("./pages/InstructorDashboard/components/EditCoupon")
);
const CreateCourse = lazy(() =>
  import("./pages/InstructorDashboard/components/CreateCourse")
);
const EditCourse = lazy(() =>
  import("./pages/InstructorDashboard/components/EditCourse")
);
const InstructorCourseDetails = lazy(() =>
  import("./pages/InstructorDashboard/instructorCourseDetails")
);
const AddVideo = lazy(() =>
  import("./pages/InstructorDashboard/components/AddVideo")
);
const EditVideo = lazy(() =>
  import("./pages/InstructorDashboard/components/EditVideo")
);

function ProfileDashboardRedirect() {
  const isInstructor = useSelector(selectIsInstructor);
  return (
    <Navigate
      to={isInstructor ? "/instructor/dashboard" : "/student/dashboard"}
      replace
    />
  );
}

function App() {
  return (
    <>
      <Suspense fallback={<LoadingSpinner fullScreen />}>
        <Routes>
          <Route element={<Layout />}>
            {/* Public Catalog & Marketing */}
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<AllCourses />} />
            <Route path="/courses/:id" element={<CourseDetails />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/categories/:categoryId" element={<Courses />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/join" element={<JoinUs />} />
            <Route path="/faq" element={<InfoPage />} />
            <Route path="/terms" element={<InfoPage />} />
            <Route path="/privacy" element={<InfoPage />} />
            <Route path="/contact" element={<InfoPage />} />
            <Route path="/help" element={<InfoPage />} />
            <Route
              path="/report-issue"
              element={<Navigate to="/join" replace />}
            />
            <Route
              path="/support"
              element={<Navigate to="/contact" replace />}
            />

            {/* Payment Callbacks */}
            <Route path="/payment-success" element={<PaymentSuccess />} />
            <Route path="/payment-failed" element={<PaymentFailed />} />

            {/* Authenticated Lesson Player */}
            <Route element={<ProtectedRoute />}>
              <Route path="/courses/:id/lesson" element={<Lesson />} />

              {/* Profile Settings */}
              <Route path="/profile" element={<Profile />}>
                <Route index element={<Navigate to="details" replace />} />
                <Route
                  path="dashboard"
                  element={<ProfileDashboardRedirect />}
                />
                <Route path="details" element={<ProfileDetails />} />
                <Route path="security" element={<ProfileSecurity />} />
              </Route>
            </Route>

            {/* Student Protected Routes */}
            <Route
              element={<ProtectedRoute allowedRoles={["student", "admin"]} />}
            >
              <Route path="/wishlist" element={<WishList />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/student">
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<StudentDashboard />} />
                <Route path="certificate/:id" element={<Certificate />} />
              </Route>
            </Route>

            {/* Instructor Protected Routes */}
            <Route
              element={
                <ProtectedRoute allowedRoles={["instructor", "admin"]} />
              }
            >
              <Route
                path="/instructor"
                element={
                  <StatsProvider>
                    <InstructorLayout />
                  </StatsProvider>
                }
              >
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<InstructorDashboard />} />
                <Route path="courses" element={<MyCourses />} />
                <Route path="courses/new" element={<CreateCourse />} />
                <Route path="courses/:id" element={<InstructorCourseDetails />} />
                <Route path="courses/:id/edit" element={<EditCourse />} />
                <Route path="courses/:id/add-video" element={<AddVideo />} />
                <Route
                  path="courses/:id/edit-video/:lessonId"
                  element={<EditVideo />}
                />
                <Route path="earnings" element={<Earnings />} />
                <Route path="coupons" element={<Coupons />} />
                <Route path="coupons/new" element={<CreateCoupon />} />
                <Route path="coupons/:id/edit" element={<EditCoupon />} />
                <Route
                  path="coupon/edit-coupon/:id"
                  element={<EditCoupon />}
                />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Guest Auth Pages */}
          <Route element={<GuestRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>
        </Routes>
      </Suspense>
      <Toaster richColors closeButton position="top-right" />
    </>
  );
}

export default App;
