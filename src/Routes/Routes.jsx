import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../Pages/Root/Root";
import ErrorPage from "../Pages/ErrorApp/ErrorApp";
import ErrorApp from "../Pages/ErrorPages/ErrorPage";
import Home from "../Pages/Home/Home";
import Apps from "../Pages/AppsAll/Apps";
import InstalledApps from "../Pages/Apps/Installed Apps/InstalledApps";
import AppDetails from "../Pages/AppDetails/AppDetails";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <Root />,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <Home />,
                loader: () => fetch("/appData.json"),
            },
            {
                path: "apps",
                children: [
                    { index: true, element: <Apps /> },
                    { path: ":id", element: <AppDetails /> },
                    {
                        path: "*",
                        element: <ErrorApp onGoBack={() => window.history.back()} />
                    }
                ],
            },
            { path: "installation", element: <InstalledApps /> },
        ],
    },
    { path: "*", element: <ErrorPage /> },
]);

