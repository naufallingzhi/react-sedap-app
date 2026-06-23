import { createRoot } from "react-dom/client";
import FrameworkList from "./frameworkList";
import './tailwind.css';
import FrameworkListSearchFillter from "./frameworkListSearchFillter";
import Responsive from "./Responsive";

createRoot(document.getElementById("root")).render(
    <div>
        {/*<FrameworkList/>*/}
        {/* <FrameworkListSearchFillter/> */}
        <Responsive/>
    </div>
)