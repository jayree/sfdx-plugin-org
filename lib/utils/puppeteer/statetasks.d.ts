import { ISOData, Subdivision } from '../isodata.js';
export declare class PuppeteerStateTasks {
    currentAddTask: Subdivision;
    currentDeactivateTask: string;
    private addTasks;
    private deactivateTasks;
    private nextAddTaskIndex;
    private nextDeactivateTaskIndex;
    private browser;
    private context;
    private auth;
    private countrycode;
    private countries;
    private language;
    private category;
    private ISOData;
    private dataFromFile;
    constructor(auth: {
        instanceUrl: string;
        accessToken: string;
    });
    private static setHTMLInputElementValue;
    private static setHTMLInputElementChecked;
    useDataFromFile(countryCode: string, data: ISOData): void;
    validateParameterCountryCode(countrycode: string): Promise<{
        selected: string | undefined;
        values: Array<{
            name: string;
            value: string;
        }>;
    }>;
    validateParameterCategory(category: string): {
        selected: string | undefined;
        values: string[] | undefined;
    };
    validateParameterLanguage(language: string): {
        selected: string | undefined;
        values: string[] | undefined;
    };
    validateData(): {
        add: Subdivision[];
        deactivate: string[];
    };
    setCountryIntegrationValue(): Promise<boolean>;
    executeAdd(): Promise<string>;
    executeDeactivate(): Promise<boolean>;
    getNextAdd(): PuppeteerStateTasks;
    getNextDeactivate(): PuppeteerStateTasks;
    close(): Promise<void>;
    open(): Promise<void>;
}
