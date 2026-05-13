
import {createRoot} from "react-dom/client"
import App from "./App"
import "./style.css"
import Context from "./ContextApi/Context"
createRoot(document.getElementById("root")).render(
    <Context>
        <App/>
    </Context>
)
