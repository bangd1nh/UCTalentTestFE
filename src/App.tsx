import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import { QueryProvider } from "./providers/QueryProvider";
import { routes } from "./routes";
import ToastContainer from "./pages/Common/ToastContainer";

const router = createBrowserRouter(routes);

function App() {
   return (
      <QueryProvider>
         <ToastContainer />
         <RouterProvider router={router} />
      </QueryProvider>
   );
}

export default App;
