/* eslint-disable @typescript-eslint/no-explicit-any */
export interface IAuth {
    token?: string | null,
    access?: IUserAuthenticate | null,
    accessToken: string,
    signin: (username: IUserState, callback: VoidFunction) => void,
    signout: (callback: VoidFunction) => void;
    getInfoToken: (key:string) =>any
}
export interface IUserState {
    name: string,
    token?: string | null,
}
export interface IUserAuthenticate {
    email?: string;
}
