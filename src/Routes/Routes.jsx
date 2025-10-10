import { createBrowserRouter } from "react-router";
import AppDetails from "../Pages/AppDetails/AppDetails";
import InstalledApps from "../Pages/Apps/Installed Apps/InstalledApps";
import Apps from "../Pages/AppsAll/Apps";
import ErrorApp from "../Pages/ErrorApp/ErrorApp";
import ErrorPage from "../Pages/ErrorPages/ErrorPage";
import Home from "../Pages/Home/Home";
import Root from "../Pages/Root/Root";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Root />,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <Home />,
                loader: () => fetch("/appData.json")
            },
            {
                path: "apps",
                children: [
                    {
                        index: true,
                        element: <Apps />
                    },
                    {
                        path: ":id",
                        element: <AppDetails />
                    },
                    {
                        path: "*",
                        element: <ErrorApp onGoBack={() => window.history.back()} />
                    },
                ],
            },
            {
                path: "installation",
                element: <InstalledApps />
            },
        ],
    },

    {
        path: "*",
        element: <ErrorPage />
    },
]);
