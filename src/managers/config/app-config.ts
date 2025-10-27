
export type Configuration<T> = { new (...args: any[]): T; };

export class AppConfig {

    private configurationMap = new Map<any, any>()

    setConfig<T>(configurationType: Configuration<T>, configuration: T) {
        this.configurationMap.set(configurationType, configuration)
    }

    getConfig<T>(configurationType: Configuration<T>): T {
        const configuration = this.configurationMap.get(configurationType)
        if (!configuration) {
            throw new Error("Configuration not found: " + configurationType)
        }

        return configuration
    }

}