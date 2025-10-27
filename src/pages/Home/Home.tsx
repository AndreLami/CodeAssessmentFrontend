import { useInjection } from 'inversify-react';
import { PlaygroundManager } from "../../managers/playground/playground-manager";

function Child() {
    const playgroundManager = useInjection(PlaygroundManager);
    return <div>Child {playgroundManager.play()}</div>
}
function Parent() {
    return <div>
        <span>Parent</span>
        <Child/>
    </div>
}

export function Home() {
    return (
        <div className="h-full w-full flex-1 flex flex-col items-center justify-center">
            <div className="m-auto">
                <h1>Hello to Pimp Me</h1>
            </div>
        </div>
    )
    
}