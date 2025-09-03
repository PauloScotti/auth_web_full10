export type User = {
    id: number,
    name: string,
    username: string,
    roles: { id: number; name: string }[],
    password: string
}