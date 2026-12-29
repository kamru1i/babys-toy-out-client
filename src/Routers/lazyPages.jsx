import { lazy } from "react";

export const Home = lazy(() => import("../Pages/Home/Home/Home"));
export const Login = lazy(() => import("../Pages/Login/Login/Login"));
export const Register = lazy(() => import("../Pages/Login/Register/Register"));
export const AllToys = lazy(() => import("../Pages/AllToys/AllToys"));
export const ViewDetails = lazy(() =>
  import("../Pages/Shared/ViewDetails/ViewDetails")
);
export const AddToy = lazy(() => import("../Pages/AddToy/AddToy"));
export const MyToys = lazy(() => import("../Pages/MyToys/MyToys"));
export const Blogs = lazy(() => import("../Pages/Blogs/Blogs"));
export const Cart = lazy(() => import("../Pages/Cart/Cart"));
export const Wishlist = lazy(() => import("../Pages/Wishlist/Wishlist"));
export const Orders = lazy(() => import("../Pages/Orders/Orders"));
export const ErrorPage = lazy(() => import("../Pages/Error/Error"));
