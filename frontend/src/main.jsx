import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
// Provider = connects the Redux store to React.
import { Provider } from "react-redux";
// store = the one central store we created in src/app/store.js
import { store } from "./store.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Wrap the app in Provider so EVERY component inside can use useSelector / useDispatch */}
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
