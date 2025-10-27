import { inject } from "inversify";
import { AppApi } from "../api/app-api";


export class PlaygroundManager {

    constructor(
        @inject(AppApi) private readonly api: AppApi
    ) {}

    play(): string {
        return 'Pong'
    }

}