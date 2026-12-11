import TaskBar from "@/components/taskbar";
import WindowFrame from '@/components/windowFrame';
import BrowserControlls from "@/components/browserControlls";

export default function TestWebbPage() {
    return(
        <div className="flex flex-col flex-1 items-center justify-center font-sans bg-blackgap-5 pt-5 pb-5">
            <WindowFrame></WindowFrame>
            <BrowserControlls></BrowserControlls>
            <TaskBar></TaskBar>
            <h1>This is a test page</h1>
        </div>
    )
}