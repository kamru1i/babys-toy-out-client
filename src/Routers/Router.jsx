import { Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import Main from "../Layout/Main";
import PrivateRoute from "./PrivateRoute";
import { API_BASE_URL } from "../config/api";
import { PageSkeleton } from "../components/Skeletons";
import {
  AddToy,
  AllToys,
  Blogs,
  Cart,
  ErrorPage,
  Home,
  Login,
  MyToys,
  Orders,
  Register,
  ViewDetails,
  Wishlist,
} from "./lazyPages";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    errorElement: (
      <Suspense fallback={<PageSkeleton />}>
        <ErrorPage />
      </Suspense>
    ),
    children: [
      {
        path: "/",
        element: (
          <Suspense fallback={<PageSkeleton />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: "/login",
        element: (
          <Suspense fallback={<PageSkeleton />}>
            <Login />
          </Suspense>
        ),
      },
      {
        path: "/register",
        element: (
          <Suspense fallback={<PageSkeleton />}>
            <Register />
          </Suspense>
        ),
      },
      {
        path: "/allToys",
        element: (
          <Suspense fallback={<PageSkeleton />}>
            <AllToys />
          </Suspense>
        ),
      },
      {
        path: "/toy/:id",
        element: (
          <Suspense fallback={<PageSkeleton />}>
            <ViewDetails />
          </Suspense>
        ),
        loader: async ({ params }) => {
          try {
            const res = await fetch(
              `${API_BASE_URL}/singleToy/${encodeURIComponent(params.id)}`
            );
            if (!res.ok) {
              return [];
            }
            const data = await res.json();
            return Array.isArray(data) ? data : data ? [data] : [];
          } catch {
            return [];
          }
        },
      },
      {
        path: "/cart",
        element: (
          <Suspense fallback={<PageSkeleton />}>
            <Cart />
          </Suspense>
        ),
      },
      {
        path: "/wishlist",
        element: (
          <Suspense fallback={<PageSkeleton />}>
            <Wishlist />
          </Suspense>
        ),
      },
      {
        path: "/orders",
        element: (
          <Suspense fallback={<PageSkeleton />}>
            <PrivateRoute>
              <Orders />
            </PrivateRoute>
          </Suspense>
        ),
      },
      {
        path: "/myToys",
        element: (
          <Suspense fallback={<PageSkeleton />}>
            <PrivateRoute>
              <MyToys />
            </PrivateRoute>
          </Suspense>
        ),
      },
      {
        path: "/addToys",
        element: (
          <Suspense fallback={<PageSkeleton />}>
            <PrivateRoute>
              <AddToy />
            </PrivateRoute>
          </Suspense>
        ),
      },
      {
        path: "/blogs",
        element: (
          <Suspense fallback={<PageSkeleton />}>
            <Blogs />
          </Suspense>
        ),
      },
    ],
  },
]);

export default router;
